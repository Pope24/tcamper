using Tcamper_server.Bases;
using Tcamper_server.Enums;

namespace Tcamper_server.Entities
{
    public class ConcertEntity : BaseEntity
    {
        public string Id { get; set; }
        public string Title { get; set; }
        public EStatusConcert StatusConcert { get; set; }
        public string Address { get; set; }
        public DateTime EventOpenTime { get; set; } = DateTime.Now;
        public DateTime OpenTime { get; set; }
        public ECategoryConcert Category { get; set; }
        public ETypeConcert Type { get; set; }
        public string Description { get; set; }
        public List<ERegulation> Regulations {  get; set; } = new();
        public string Organizer { get; set; }
        public string ImageUrl { get; set; }
        public ICollection<TicketEntity>? Tickets { get; set; }
    }
}
