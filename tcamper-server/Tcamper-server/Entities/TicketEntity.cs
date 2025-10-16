using Tcamper_server.Bases;
using Tcamper_server.Enums;

namespace Tcamper_server.Entities
{
    public class TicketEntity : BaseEntity
    {
        public string Id { get; set; }
        public string NameSeat { get; set; }
        public int PriorityOrder {  get; set; }
        public bool IsFOH { get; set; } = false;
        public ETypeSeat TypeSeat { get; set; }
        public decimal Price { get; set; }
        public string ConcertId { get; set; }
        public ConcertEntity? Concert { get; set; }
    }
}
