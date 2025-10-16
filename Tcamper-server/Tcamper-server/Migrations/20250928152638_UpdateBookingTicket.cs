using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Tcamper_server.Migrations
{
    /// <inheritdoc />
    public partial class UpdateBookingTicket : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Bookings_Tickets_TicketId",
                table: "Bookings");

            migrationBuilder.DropIndex(
                name: "IX_Bookings_TicketId",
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

            migrationBuilder.CreateIndex(
                name: "IX_Bookings_TicketId",
                table: "Bookings",
                column: "TicketId");

            migrationBuilder.AddForeignKey(
                name: "FK_Bookings_Tickets_TicketId",
                table: "Bookings",
                column: "TicketId",
                principalTable: "Tickets",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
