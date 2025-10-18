using Microsoft.EntityFrameworkCore;
using Tcamper_server.Entities;

namespace Tcamper_server.Repositories.Impl
{
    public class TicketRepository : ITicketRepository
    {
        private readonly TcamperDbContext _dbContext;

        public TicketRepository(TcamperDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<TicketEntity> GetTicketById(string id)
        {
            return await _dbContext.Tickets.FirstAsync(t => t.Id == id);
        }
    }
}
