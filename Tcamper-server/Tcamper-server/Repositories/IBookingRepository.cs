using Tcamper_server.Entities;

namespace Tcamper_server.Repositories
{
    public interface IBookingRepository
    {
        public Task<bool> AddBookingAsync(BookingEntity entity);
        public Task<IEnumerable<BookingEntity>> GetBookingsAsync();
        public Task<IEnumerable<BookingEntity>> GetBookingsByOrderIdAsync(string userId);
        public Task<IEnumerable<BookingEntity>> GetBookingsByCamperIdAsync(string userId);
    }
}
