using Tcamper_server.Bases;
using Tcamper_server.Entities;
using Tcamper_server.Enums;

namespace Tcamper_server.Models
{
    public class TicketModel
    {
        public string Id { get; set; }
        public string NameSeat { get; set; }
        public int PriorityOrder { get; set; }
        public ETypeSeat TypeSeat { get; set; }
        public string? TypeSeatName { get; set; }
        public decimal Price { get; set; }
        public string ConcertId { get; set; }
        public ConcertEntity? Concert { get; set; }
    }
}
