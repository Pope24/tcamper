using Tcamper_server.Entities;

namespace Tcamper_server.Services
{
    public interface IBookingService
    {
        public Task<BookingEntity> AddBookingAsync(BookingEntity entity);
        public Task<IEnumerable<BookingEntity>> GetBookingsAsync();
        public Task<IEnumerable<BookingEntity>> GetBookingsByOrderIdAsync(string userId);
        public Task<IEnumerable<BookingEntity>> GetBookingsByCamperIdAsync(string userId);
    }
}
