using System.ComponentModel;

namespace Tcamper_server.Enums
{
    public enum EStepBooking
    {
        [Description("Xác nhận đơn")]
        ConfirmOrder = 0,

        [Description("Đặt cọc đơn")]
        DepositOrder = 1,

        [Description("Đang xử lý")]
        InProgress = 2,

        [Description("Cọc thành công")]
        DepositSuccessful = 3,

        [Description("Tiến hành săn vé")]
        ProceedHuntTicket = 4,

        [Description("Săn thành công")]
        HuntSuccessful = 5,

        [Description("Hoàn thành")]
        Completed = 6
    }
}
