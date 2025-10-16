using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Tcamper_server.Entities;
using Tcamper_server.Services;

namespace Tcamper_server.Controllers
{
    [Route("api/v1/booking")]
    [ApiController]
    public class BookingController : ControllerBase
    {
        private readonly IBookingService bookingService;

        public BookingController(IBookingService _bookingService)
        {
            this.bookingService = _bookingService;
        }
        [HttpPost]
        public async Task<IActionResult> AddBookingAsync([FromBody] BookingEntity entity)
        {
            if (entity == null)
                return BadRequest("Booking data is required");
            entity.Id = Guid.NewGuid().ToString();
            var result = await bookingService.AddBookingAsync(entity);

            return Ok(new { message = "Booking created successfully", booking = entity });
        }

        // GET: api/v1/booking
        [HttpGet]
        public async Task<IActionResult> GetAllBookingsAsync()
        {
            var bookings = await bookingService.GetBookingsAsync();
            return Ok(bookings);
        }

        // GET: api/v1/booking/camper/{camperId}
        [HttpGet("camper/{camperId}")]
        public async Task<IActionResult> GetBookingsByCamperAsync(string camperId)
        {
            var bookings = await bookingService.GetBookingsByCamperIdAsync(camperId);
            return Ok(bookings);
        }

        // GET: api/v1/booking/order/{orderId}
        [HttpGet("order/{orderId}")]
        public async Task<IActionResult> GetBookingsByOrderAsync(string orderId)
        {
            var bookings = await bookingService.GetBookingsByOrderIdAsync(orderId);
            return Ok(bookings);
        }
    }
}
