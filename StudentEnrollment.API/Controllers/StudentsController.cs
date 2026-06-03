using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentEnrollment.API.Data;
using StudentEnrollment.API.Domain;
using StudentEnrollment.API.DTO;

namespace StudentEnrollment.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly StudentDbContext dbContext;

    public StudentsController(StudentDbContext dbContext)
    {
        this.dbContext = dbContext;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllStudents()
    {
        var students = await dbContext.Students
            .OrderBy(student => student.Id)
            .ToListAsync();

        return Ok(students);
    }

    [HttpPost]
    public async Task<IActionResult> CreateStudent(CreateStudentRequestDTO request)
    {
        if (string.IsNullOrWhiteSpace(request.StudentName) || string.IsNullOrWhiteSpace(request.Programme))
        {
            return BadRequest("StudentName and Programme are required.");
        }

        var student = new Student
        {
            StudentName = request.StudentName.Trim(),
            Programme = request.Programme.Trim(),
            EnrollmentStatus = request.EnrollmentStatus.Trim()
        };

        if (!IsValidStatus(student.EnrollmentStatus))
        {
            return BadRequest("EnrollmentStatus must be either Active or Pending.");
        }

        dbContext.Students.Add(student);
        await dbContext.SaveChangesAsync();

        return Created($"/api/students/{student.Id}", student);
    }

    [HttpPut]
    [Route("{id:int}")]
    public async Task<IActionResult> UpdateEnrollmentStatus(
        int id,
        UpdateEnrollmentStatusRequestDTO request)
    {
        var student = await dbContext.Students.FindAsync(id);

        if (student == null)
        {
            return NotFound();
        }

        if (string.IsNullOrWhiteSpace(request.EnrollmentStatus))
        {
            return BadRequest("EnrollmentStatus is required.");
        }

        var normalizedStatus = request.EnrollmentStatus.Trim();

        if (!IsValidStatus(normalizedStatus))
        {
            return BadRequest("EnrollmentStatus must be either Active or Pending.");
        }

        student.EnrollmentStatus = normalizedStatus;

        await dbContext.SaveChangesAsync();

        return Ok(student);
    }

    [HttpDelete]
    [Route("{id:int}")]
    public async Task<IActionResult> DeleteStudent(int id)
    {
        var student = await dbContext.Students.FindAsync(id);

        if (student == null)
        {
            return NotFound();
        }

        dbContext.Students.Remove(student);

        await dbContext.SaveChangesAsync();

        return Ok(student);
    }

    private static bool IsValidStatus(string status)
    {
        return status is "Active" or "Pending";
    }
}
