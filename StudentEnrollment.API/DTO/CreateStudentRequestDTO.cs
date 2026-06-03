namespace StudentEnrollment.API.DTO;

public class CreateStudentRequestDTO
{
    public string StudentName { get; set; } = string.Empty;

    public string Programme { get; set; } = string.Empty;

    public string EnrollmentStatus { get; set; } = string.Empty;
}
public class UpdateEnrollmentStatusRequestDTO
{
    public string EnrollmentStatus { get; set; } = string.Empty;
}
