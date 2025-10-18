using Tcamper_server.Entities;
using Tcamper_server.Repositories;

namespace Tcamper_server.Services.Impl
{
    public class BookingService : IBookingService
    {
        private readonly IBookingRepository bookingRepository;

        public BookingService(IBookingRepository _bookingRepository)
        {
            this.bookingRepository = _bookingRepository;
        }

        public async Task<BookingEntity> AddBookingAsync(BookingEntity entity)
        {
            await bookingRepository.AddBookingAsync(entity);
            return entity;
        }

        public async Task<IEnumerable<BookingEntity>> GetBookingsAsync()
        {
            return await bookingRepository.GetBookingsAsync();
        }

        public async Task<IEnumerable<BookingEntity>> GetBookingsByCamperIdAsync(string userId)
        {
            return await bookingRepository.GetBookingsByCamperIdAsync(userId);
        }

        public async Task<IEnumerable<BookingEntity>> GetBookingsByOrderIdAsync(string userId)
        {
            return await bookingRepository.GetBookingsByOrderIdAsync(userId);
        }
    }
}
