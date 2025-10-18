using Microsoft.EntityFrameworkCore;
using Tcamper_server.Entities;

namespace Tcamper_server.Repositories.Impl
{
    public class BookingRepository : IBookingRepository
    {
        private readonly TcamperDbContext _context;

        public BookingRepository(TcamperDbContext context)
        {
            _context = context;
        }

        public async Task<bool> AddBookingAsync(BookingEntity entity)
        {
            await _context.Bookings.AddAsync(entity);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<BookingEntity>> GetBookingsAsync()
        {
            var res = await _context.Bookings.ToListAsync();
            return res;
        }

        public async Task<IEnumerable<BookingEntity>> GetBookingsByCamperIdAsync(string userId)
        {
            var res = await _context.Bookings.Where(b => b.CamperId == userId).ToListAsync();
            return res;
        }

        public async Task<IEnumerable<BookingEntity>> GetBookingsByOrderIdAsync(string userId)
        {
            var res = await _context.Bookings.Where(b => b.OrdererId == userId).ToListAsync();
            return res;
        }
    }
}
