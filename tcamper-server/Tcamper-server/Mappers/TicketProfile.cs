using AutoMapper;
using Tcamper_server.Entities;
using Tcamper_server.Helpers;
using Tcamper_server.Models;
namespace Tcamper_server.Mappers
{
    public class TicketProfile : Profile
    {
        public TicketProfile()
        {
            CreateMap<TicketEntity, TicketModel>()
                .ForMember(dest => dest.TypeSeatName,
                           opt => opt.MapFrom(src => EnumHelper.GetDescription(src.TypeSeat)));

            CreateMap<TicketModel, TicketEntity>()
                .ForMember(dest => dest.Concert, opt => opt.Ignore());
        }
    }
}
