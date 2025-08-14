using System.ComponentModel;
using System.Net.Sockets;

namespace Tcamper_server.Enums
{
    public enum ETypeComplaint
    {
        [Description("Không nhận được vé")]
        TicketNotReceived = 0,

        [Description("Vé không hợp lệ")]
        InvalidTicket = 1,

        [Description("Giao vé trễ")]
        LateTicketDelivery = 2,

        [Description("Sai loại vé")]
        WrongTypeTicket = 3,

        [Description("Hủy mà không báo lý do")]
        CancelledWithoutReason = 4,

        [Description("Không hoàn tiền sau khi hủy")]
        NoRefundAfterCancellation = 5
    }
}
