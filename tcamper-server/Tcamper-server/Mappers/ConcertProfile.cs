using AutoMapper;
using Tcamper_server.Entities;
using Tcamper_server.Helpers;
using Tcamper_server.Models;

namespace Tcamper_server.Mappers
{
    public class ConcertProfile : Profile
    {
        public ConcertProfile()
        {
            CreateMap<ConcertEntity, ConcertModel>()
                .ForMember(des => des.CategoryName,
                                  otp => otp.MapFrom(src => EnumHelper.GetDescription(src.Category)))
                .ForMember(des => des.TypeName,
                                  otp => otp.MapFrom(src => EnumHelper.GetDescription(src.Type)))
                .ForMember(des => des.StatusConcertName,
                                  otp => otp.MapFrom(src => EnumHelper.GetDescription(src.StatusConcert)))
                .ForMember(des => des.Regulations,
                       otp => otp.MapFrom(src => src.Regulations.Select(r => new RegulationModel
                       {
                           Regulation = r,
                           Description = EnumHelper.GetDescription(r)
                       }).ToList()));
            CreateMap<ConcertModel, ConcertEntity>()
                .ForMember(des => des.Regulations,
                       otp => otp.MapFrom(src => src.Regulations.Select(r => r.Regulation).ToList()));
        }
    }
}
