using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Tcamper_server.Migrations
{
    /// <inheritdoc />
    public partial class AlterConcertEntity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Regulation",
                table: "Concerts");

            migrationBuilder.AddColumn<string>(
                name: "Regulations",
                table: "Concerts",
                type: "jsonb",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Regulations",
                table: "Concerts");

            migrationBuilder.AddColumn<int[]>(
                name: "Regulation",
                table: "Concerts",
                type: "integer[]",
                nullable: false,
                defaultValue: new int[0]);
        }
    }
}
