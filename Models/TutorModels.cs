namespace VidyaMitraAI.Models;

public class ChatMessage
{
    public string Role { get; set; } = "user"; // "user" or "assistant"
    public string Text { get; set; } = string.Empty;
}

public class TutorRequest
{
    public string Question { get; set; } = string.Empty;
    public string Language { get; set; } = "Telugu"; // Telugu, Hindi, Tamil, Kannada, Malayalam, English
    public bool CodeMixMode { get; set; } = false;
    public string TutorMode { get; set; } = "direct"; // "socratic" or "direct"
    public string? ImageBase64 { get; set; } // For Snap-and-Solve
    public List<ChatMessage> History { get; set; } = new();
}

public class TutorResponse
{
    public string Answer { get; set; } = string.Empty;
    public string Language { get; set; } = string.Empty;
    public List<string> KeyFormulas { get; set; } = new();
    public bool IsDemo { get; set; }
}