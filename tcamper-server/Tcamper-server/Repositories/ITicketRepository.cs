using Tcamper_server.Entities;

namespace Tcamper_server.Repositories
{
    public interface ITicketRepository
    {
        public Task<TicketEntity> GetTicketById(string id);
    }
}
