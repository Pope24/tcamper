using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using Net.payOS;
using Tcamper_server.Entities;
using Tcamper_server.Repositories;
using Tcamper_server.Repositories.Impl;
using Tcamper_server.Services;
using Tcamper_server.Services.Impl;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocalhostPortal",
        policy =>
        {
            //policy.WithOrigins(
            //    "http://localhost:3000", 
            //    "http://tcamper-portal.s3-website-ap-southeast-1.amazonaws.com",
            //    "http://tcamper-portal.s3.ap-southeast-1.amazonaws.com"
            //    )
            //      .AllowAnyHeader()
            //      .AllowAnyMethod()
            //      .AllowCredentials();
            policy.AllowAnyOrigin()
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});
// Add DbContext
builder.Services.AddDbContext<TcamperDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

//Add AutoMapper
builder.Services.AddAutoMapper(typeof(Program).Assembly);

//Add Repositories
builder.Services.AddScoped<IConcertRepository, ConcertRepository>();
builder.Services.AddScoped<IBookingRepository, BookingRepository>();
builder.Services.AddScoped<ITicketRepository, TicketRepository>();
builder.Services.AddScoped<ITransactionRepository, TransactionRepository>();

// Add Services
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IEmailService, EmailService>();
builder.Services.AddScoped<IConcertService, ConcertService>();
builder.Services.AddScoped<IBookingService, BookingService>();
builder.Services.AddScoped<IPaymentService, PaymentService>();
builder.Services.AddScoped<ITicketService, TicketService>();
builder.Services.AddScoped<ITransactionService, TransactionService>();

// Add Identity
builder.Services
    .AddIdentity<UserEntity, IdentityRole>(options =>
    {
        options.Password.RequireNonAlphanumeric = false;
        options.Password.RequiredLength = 8;
        options.Password.RequireUppercase = false;
        options.Password.RequireLowercase = false;
        options.User.RequireUniqueEmail = true;
        options.SignIn.RequireConfirmedAccount = false;
        options.SignIn.RequireConfirmedEmail = false;
        options.SignIn.RequireConfirmedPhoneNumber = false;
    })
    .AddEntityFrameworkStores<TcamperDbContext>()
    .AddDefaultTokenProviders();

var clientId = builder.Configuration["PayOS:ClientId"];
var apiKey = builder.Configuration["PayOS:ApiKey"];
var checksumKey = builder.Configuration["PayOS:ChecksumKey"];

builder.Services.AddSingleton(new PayOS(clientId, apiKey, checksumKey));

// Add controllers
builder.Services.AddControllers();

// Add Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Tcamper API",
        Version = "v1",
        Description = "API Documentation for Tcamper",
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Tcamper API V1");
    });
}
app.UseRouting();

app.UseCors("AllowLocalhostPortal");
//app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
