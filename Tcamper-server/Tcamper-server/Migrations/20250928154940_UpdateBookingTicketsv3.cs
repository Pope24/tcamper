using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Tcamper_server.Migrations
{
    /// <inheritdoc />
    public partial class UpdateBookingTicketsv3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "TicketIds",
                table: "Bookings");

            migrationBuilder.AddColumn<string>(
                name: "BookingEntityId",
                table: "Tickets",
                type: "text",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Tickets_BookingEntityId",
                table: "Tickets",
                column: "BookingEntityId");

            migrationBuilder.AddForeignKey(
                name: "FK_Tickets_Bookings_BookingEntityId",
                table: "Tickets",
                column: "BookingEntityId",
                principalTable: "Bookings",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Tickets_Bookings_BookingEntityId",
                table: "Tickets");

            migrationBuilder.DropIndex(
                name: "IX_Tickets_BookingEntityId",
                table: "Tickets");

            migrationBuilder.DropColumn(
                name: "BookingEntityId",
                table: "Tickets");

            migrationBuilder.AddColumn<List<string>>(
                name: "TicketIds",
                table: "Bookings",
                type: "text[]",
                nullable: false);
        }
    }
}
