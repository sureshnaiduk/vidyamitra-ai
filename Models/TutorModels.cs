namespace VidyaMitraAI.Models;

public class ChatMessage
{
    public string Role { get; set; } = "user"; // "user" or "assistant"
    public string Text { get; set; } = string.Empty;
}

public class TutorRequest
{
    public string? DocumentBase64 { get; set; }
    public string? DocumentMimeType { get; set; }
    public string Question { get; set; } = string.Empty;
    public string Language { get; set; } = "Kannada";
    public string Subject { get; set; } = "Maths";
    public string Board { get; set; } = "NCERT"; // NCERT, CBSE, ICSE, State Board
    public bool CodeMixMode { get; set; } = false;
    public string TutorMode { get; set; } = "direct";
    public string? ImageBase64 { get; set; }
    public List<ChatMessage> History { get; set; } = new();
}

public class TutorResponse
{
    public string Answer { get; set; } = string.Empty;
    public string Language { get; set; } = string.Empty;
    public List<string> KeyFormulas { get; set; } = new();
    public bool IsDemo { get; set; }
    public bool IsTruncated { get; set; }
}