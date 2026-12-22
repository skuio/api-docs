// SKU.io → Power BI / Excel (Power Query M)
//
// Reads every page of one SKU.io list endpoint with the incremental-sync cursor and returns it as a table.
// Needs two text parameters in the same file: BaseUrl (https://your-company.sku.io) and ApiToken
// (a SKU.io Personal Access Token with the read scopes you need).
//
// Usage:
//   SkuIo("api/v2/products", null)                          full table
//   SkuIo("api/v2/inventory-movements", RangeStart)         rows updated at or after RangeStart (incremental refresh)
//
// Guide: https://developer.sku.io/docs/guides/reporting-integrations#power-bi-quickstart
let
    SkuIo = (EntityPath as text, optional UpdatedSince as nullable any) as table =>
        let
            SinceText =
                if UpdatedSince = null then null
                else DateTimeZone.ToText(
                    DateTimeZone.ToUtc(
                        if Value.Is(UpdatedSince, type datetimezone) then UpdatedSince
                        else DateTime.AddZone(DateTime.From(UpdatedSince), 0)
                    ),
                    [Format = "yyyy-MM-ddTHH:mm:ssZ", Culture = "en-US"]
                ),
            BaseQuery =
                [per_page = "200"]
                & (if SinceText = null then [] else [#"filter[updated_since]" = SinceText]),

            // One page. A 429 waits Retry-After seconds and retries (IsRetry skips Power Query's response cache).
            GetPage = (cursor as text, attempt as number) as record =>
                let
                    Response = Web.Contents(
                        BaseUrl,
                        [
                            RelativePath = EntityPath,
                            Query = BaseQuery & [cursor = cursor],
                            Headers = [Authorization = "Bearer " & ApiToken, Accept = "application/json"],
                            ManualStatusHandling = {429},
                            IsRetry = attempt > 0
                        ]
                    ),
                    Status = Value.Metadata(Response)[Response.Status],
                    RetryAfter = try Number.From(Value.Metadata(Response)[Headers][#"Retry-After"]) otherwise 30,
                    Page =
                        if Status = 429 then
                            if attempt >= 5 then error "SKU.io rate limit: still throttled after 5 retries"
                            else Function.InvokeAfter(() => GetPage(cursor, attempt + 1), #duration(0, 0, 0, RetryAfter))
                        else Json.Document(Response)
                in
                    Page,

            Pages = List.Generate(
                () => GetPage("", 0),
                each _ <> null,
                each if _[meta][next_cursor] = null then null else GetPage(_[meta][next_cursor], 0),
                each _[data]
            ),
            Rows = List.Combine(Pages),
            Result =
                if List.IsEmpty(Rows) then #table({"id", "updated_at"}, {})
                else Table.FromRecords(Rows, null, MissingField.UseNull)
        in
            Result
in
    SkuIo
