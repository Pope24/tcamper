using System.ComponentModel;

namespace Tcamper_server.Enums
{
    public enum EStatusConcert
    {
        [Description("Chưa mở bán")]
        PrepareForSale = 0,
        [Description("Đang mở bán")]
        OnSale = 1,
        [Description("Kết thúc mở bán")]
        Closed = 2
    }
    public enum ETypeConcert
    {
        [Description("Concert trong nước")]
        Domestic = 0,

        [Description("Concert quốc tế")]
        International = 1,

        [Description("Fan Meeting")]
        FanMeeting = 2
    }
    public enum ECategoryConcert
    {
        [Description("Liveshow")]
        Liveshow = 0,

        [Description("Fan Meeting")]
        FanMeeting = 1,

        [Description("Nghệ thuật")]
        Art = 2,

        [Description("Nghệ thuật biểu diễn")]
        PerformingArts = 3
    }
    public enum ERegulation
    {
        [Description("Vé chỉ được phát hành trên nền tảng CTicket (CTicket.vn), là kênh bán vé chính thức và duy nhất của XOAY TRÒN CONCERT. BTC từ chối giải quyết những trường hợp mua vé từ nguồn khác nếu có vấn đề hay tranh chấp xảy ra.")]
        OfficialTicketPlatform = 1,

        [Description("Mỗi giao dịch chỉ được mua tối đa 06 vé. Mỗi vé chỉ có hiệu lực cho một người tham dự. BTC chỉ cấp 01 vòng tay duy nhất cho 01 vé.")]
        MaxTicketsPerTransaction = 2,

        [Description("Thời gian chọn vé trên mỗi đơn hàng là: 05 (năm) phút, thời gian thanh toán là: 10 (mười) phút.")]
        TimeLimitForSelectionAndPayment = 3,

        [Description("Sau khi khách hàng thanh toán mua vé thành công, trong vòng từ 05 (năm) đến 10 (mười) phút CTicket sẽ gửi email tới khách hàng bao gồm mã vé QR, hạng vé và số ghế. ...")]
        TicketDeliveryAndEmailPolicy = 4,

        [Description("Đối với Vé thuộc hạng Vé ngồi, khi mua vé khách hàng sẽ được chọn khu vực, không được chọn vị trí ngồi chính xác. ...")]
        SeatingTicketPolicy = 5,

        [Description("Đối với Vé thuộc hạng Vé đứng, khi mua vé khách hàng sẽ được chọn khu vực đứng. ...")]
        StandingTicketPolicy = 6,

        [Description("BTC có quyền từ chối đổi hoặc hoàn lại vé trong mọi trường hợp, trừ khi sự kiện bị hủy hoàn toàn do lỗi từ phía BTC.")]
        NoRefundPolicy = 7,

        [Description("Vé đã mua chỉ áp dụng cho đúng sự kiện, thời gian và địa điểm ghi trên vé. ...")]
        EventSpecificTicketOnly = 8,

        [Description("BTC không chịu trách nhiệm đối với việc vé bị mất, hư hỏng hoặc không còn nguyên vẹn.")]
        TicketLossOrDamageDisclaimer = 9,

        [Description("BTC có quyền từ chối đối với các trường hợp không có vé hoặc vòng tay hợp lệ hoặc có hành vi gây rối tại địa điểm diễn ra sự kiện.")]
        EntryAndBehaviorPolicy = 10,

        [Description("Khi tham dự chương trình, khán giả đồng ý cho phép BTC sử dụng hình ảnh/video có thể ghi lại mình để khai thác cho sản phẩm quảng bá trong phạm vi sự kiện.")]
        MediaUsageConsent = 11,

        [Description("Việc hoàn tất mua vé đồng nghĩa với việc bạn đã đọc, hiểu và đồng ý tuân thủ toàn bộ các điều khoản và điều kiện nêu trên.")]
        TermsAcceptance = 12,

        [Description("Khi thực hiện check-in tại sự kiện, người tham dự sẽ nhận được vòng tay và quà tặng tùy theo hạng vé.")]
        CheckInBenefits = 13,

        [Description("Các điều kiện hợp lệ để vào sự kiện: Có vòng đeo tay nguyên vẹn. Có thể xuất trình vé điện tử khi được yêu cầu bất kỳ lúc nào.")]
        EntryRequirements = 14,

        [Description("BTC có quyền thay đổi thời gian, địa điểm hoặc nội dung chương trình nếu cần thiết vì lý do bất khả kháng.")]
        EventChangePolicy = 15,

        [Description("Trong trường hợp sự kiện bị hủy hoàn toàn do lỗi từ phía BTC, người mua sẽ được hoàn lại giá trị vé theo chính sách cụ thể được công bố sau đó.")]
        CancellationRefundPolicy = 16,

        [Description("Mọi vấn đề liên quan đến vé sự kiện cần hỗ trợ, bạn vui lòng liên hệ với CTicket theo số hotline: 1900636686.")]
        SupportContactInfo = 17
    }

}
