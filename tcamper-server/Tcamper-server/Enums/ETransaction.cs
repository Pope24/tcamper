using System.ComponentModel;

namespace Tcamper_server.Enums
{
    public enum ETypeTransaction
    {
        [Description("Nạp tiền")]
        Deposit = 0,

        [Description("Rút tiền")]
        Withdraw = 1,

        [Description("Thanh toán")]
        Payment = 2
    }

    public enum EStatusTransaction
    {
        [Description("Chờ xử lý")]
        Pending = 0,

        [Description("Thành công")]
        Success = 1,

        [Description("Thất bại")]
        Failed = 2,

        [Description("Đã hủy")]
        Cancelled = 3
    }
}
