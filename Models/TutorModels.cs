namespace VidyaMitraAI.Models;

public class TutorRequest
{
    public string Question { get; set; } = string.Empty;
    public string Language { get; set; } = "Telugu"; // Telugu, Hindi, Tamil, Kannada, Malayalam, English
    public bool CodeMixMode { get; set; } = true;
    public string TutorMode { get; set; } = "socratic"; // "socratic" or "direct"
    public string? ImageBase64 { get; set; } // For Snap-and-Solve
}

public class TutorResponse
{
    public string Answer { get; set; } = string.Empty;
    public string Language { get; set; } = string.Empty;
    public List<string> KeyFormulas { get; set; } = new();
    public bool IsDemo { get; set; }
}
