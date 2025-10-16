using AutoMapper;
using Tcamper_server.Entities;
using Tcamper_server.Models;

namespace Tcamper_server.Mappers
{
    public class UserProfile : Profile
    {
        public UserProfile()
        {
            CreateMap<UserEntity, UserModel>()
                .ForMember(dest => dest.StatusName,
                           opt => opt.MapFrom(src => src.Status.ToString())) 

                .ForMember(dest => dest.RoleName,
                           opt => opt.MapFrom(src => src.Role.ToString())) 
                .ForMember(dest => dest.CamperBookings, opt => opt.Ignore())
                .ForMember(dest => dest.OrdererBookings, opt => opt.Ignore())
                .ForMember(dest => dest.Transactions, opt => opt.Ignore())
                .ForMember(dest => dest.Complaints, opt => opt.Ignore())
                .ForMember(dest => dest.Feedbacks, opt => opt.Ignore());

            CreateMap<UserModel, UserEntity>()

                .ForMember(dest => dest.CamperBookings, opt => opt.Ignore())
                .ForMember(dest => dest.OrdererBookings, opt => opt.Ignore())
                .ForMember(dest => dest.Transactions, opt => opt.Ignore())
                .ForMember(dest => dest.Complaints, opt => opt.Ignore())
                .ForMember(dest => dest.Feedbacks, opt => opt.Ignore())

                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.UserName, opt => opt.Ignore())
                .ForMember(dest => dest.NormalizedUserName, opt => opt.Ignore())
                .ForMember(dest => dest.NormalizedEmail, opt => opt.Ignore())
                .ForMember(dest => dest.EmailConfirmed, opt => opt.Ignore())
                .ForMember(dest => dest.PasswordHash, opt => opt.Ignore());
        }
    }
}
