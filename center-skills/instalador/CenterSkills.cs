using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.Net;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

[assembly: AssemblyTitle("Center Skills")]
[assembly: AssemblyProduct("Center Skills - Sena")]
[assembly: AssemblyVersion("1.0.0.0")]

class Falha : Exception { public Falha(string m) : base(m) { } }

class Janela : Form
{
    const int W = 560, H = 320;
    static readonly Color Verde = Color.FromArgb(48, 209, 88);
    static readonly Color Vermelho = Color.FromArgb(239, 68, 68);
    static readonly Rectangle Cartao = new Rectangle(38, 32, 484, 256);

    readonly Bitmap ceu;
    readonly System.Windows.Forms.Timer relogio = new System.Windows.Forms.Timer();
    string titulo = "Iniciando Center Skills", detalhe = "Verificando servidor local em 127.0.0.1";
    int estado = 0;
    double progresso = 12;
    Rectangle botao = Rectangle.Empty, fechar = new Rectangle(W - 38, 12, 24, 24);
    bool sobreBotao, sobreFechar;

    [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool ReleaseCapture();
    [System.Runtime.InteropServices.DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr h, int m, int w, int l);

    public Janela()
    {
        Text = "Center Skills · Sena";
        ClientSize = new Size(W, H);
        FormBorderStyle = FormBorderStyle.None;
        StartPosition = FormStartPosition.CenterScreen;
        DoubleBuffered = true;
        BackColor = Color.FromArgb(5, 5, 7);
        ceu = DesenharCeu();
        using (var g = new GraphicsPath()) { g.AddPath(Redondo(new Rectangle(0, 0, W, H), 16), false); Region = new Region(g); }
        relogio.Interval = 33;
        relogio.Tick += delegate { Andar(); Invalidate(); };
        relogio.Start();
        Shown += delegate { var t = new Thread(Trabalhar); t.IsBackground = true; t.Start(); };
    }

    static GraphicsPath Redondo(Rectangle r, int raio)
    {
        var p = new GraphicsPath();
        int d = raio * 2;
        p.AddArc(r.X, r.Y, d, d, 180, 90);
        p.AddArc(r.Right - d, r.Y, d, d, 270, 90);
        p.AddArc(r.Right - d, r.Bottom - d, d, d, 0, 90);
        p.AddArc(r.X, r.Bottom - d, d, d, 90, 90);
        p.CloseFigure();
        return p;
    }

    static PointF Curva(PointF a, PointF b, PointF c, double t)
    {
        return new PointF((float)((1 - t) * (1 - t) * a.X + 2 * (1 - t) * t * b.X + t * t * c.X), (float)((1 - t) * (1 - t) * a.Y + 2 * (1 - t) * t * b.Y + t * t * c.Y));
    }

    static double Gauss(Random r) { return Math.Sqrt(-2 * Math.Log(Math.Max(r.NextDouble(), 1e-9))) * Math.Cos(2 * Math.PI * r.NextDouble()); }

    Bitmap DesenharCeu()
    {
        var bmp = new Bitmap(W, H);
        var rnd = new Random(7);
        using (var g = Graphics.FromImage(bmp))
        {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.Clear(Color.FromArgb(5, 5, 7));
            var faixas = new[] {
                new { a = new PointF(-0.15f * W, 0.62f * H), b = new PointF(0.45f * W, 0.34f * H), c = new PointF(1.15f * W, 0.30f * H), n = 420, rx = 0.32f * W, ini = 0.08, fim = 0.045 },
                new { a = new PointF(0.42f * W, 0.40f * H), b = new PointF(0.72f * W, 0.42f * H), c = new PointF(0.80f * W, 0.62f * H), n = 140, rx = 0.18f * W, ini = 0.03, fim = 0.03 } };
            foreach (var f in faixas)
                for (int k = 0; k <= 8; k++)
                {
                    double t = k / 8.0;
                    PointF p = Curva(f.a, f.b, f.c, t);
                    float ry = (float)((f.ini + (f.fim - f.ini) * t) * H * 1.7);
                    for (int c = 1; c <= 6; c++)
                        using (var br = new SolidBrush(Color.FromArgb(5, 201, 204, 214)))
                            g.FillEllipse(br, p.X - f.rx * c / 12f, p.Y - ry * c / 12f, f.rx * c / 6f, ry * c / 6f);
                }
            foreach (var f in faixas)
                for (int i = 0; i < f.n; i++)
                {
                    double t = rnd.NextDouble();
                    PointF p = Curva(f.a, f.b, f.c, t);
                    PointF q = Curva(f.a, f.b, f.c, Math.Min(1, t + 0.01));
                    double tx = q.X - p.X, ty = q.Y - p.Y, ln = Math.Sqrt(tx * tx + ty * ty); if (ln < 1e-6) ln = 1;
                    double esp = (f.ini + (f.fim - f.ini) * t) * H;
                    double off = Gauss(rnd) * esp, ao = Gauss(rnd) * 5;
                    double px = p.X + (-ty / ln) * off + tx / ln * ao, py = p.Y + (tx / ln) * off + ty / ln * ao;
                    if (px < 0 || px > W || py < 0 || py > H) continue;
                    double perto = Math.Exp(-((off / esp) * (off / esp)) / 2);
                    double r = 0.5 + rnd.NextDouble() * 0.8 + (rnd.NextDouble() < 0.02 ? 0.8 : 0);
                    double alfa = Math.Min(1, 0.1 + perto * 0.55 * rnd.NextDouble() + (rnd.NextDouble() < 0.04 ? 0.4 : 0));
                    using (var br = new SolidBrush(Color.FromArgb((int)(alfa * 255), 232, 233, 239))) g.FillEllipse(br, (float)(px - r), (float)(py - r), (float)(2 * r), (float)(2 * r));
                }
            for (int i = 0; i < 110; i++)
            {
                double px = rnd.NextDouble() * W, py = rnd.NextDouble() * H;
                bool forte = rnd.NextDouble() < 0.08;
                double r = forte ? 1 + rnd.NextDouble() * 0.8 : 0.45 + rnd.NextDouble() * 0.6;
                double alfa = forte ? 0.9 : 0.2 + rnd.NextDouble() * 0.6;
                using (var br = new SolidBrush(Color.FromArgb((int)(alfa * 255), 255, 255, 255))) g.FillEllipse(br, (float)(px - r), (float)(py - r), (float)(2 * r), (float)(2 * r));
            }
            using (var br = new LinearGradientBrush(new Rectangle(0, (int)(H * 0.55), W, (int)(H * 0.45) + 1), Color.FromArgb(0, 3, 3, 4), Color.FromArgb(230, 3, 3, 4), 90f)) g.FillRectangle(br, 0, (int)(H * 0.55), W, H);
        }
        return bmp;
    }

    void Andar()
    {
        if (estado == 0) progresso += (92 - progresso) * 0.025;
        else if (estado == 1) progresso += (100 - progresso) * 0.18;
    }

    void Mostrar(string t, string d)
    {
        BeginInvoke((Action)delegate { titulo = t; detalhe = d; Invalidate(); });
    }

    void Terminar(int novo, string t, string d)
    {
        BeginInvoke((Action)delegate
        {
            estado = novo;
            titulo = t;
            detalhe = d;
            if (novo == 2) botao = new Rectangle(Cartao.X + 32, Cartao.Bottom - 54, Cartao.Width - 64, 38);
            Invalidate();
        });
    }

    void Trabalhar()
    {
        try
        {
            Lancador.Executar(Mostrar);
            Terminar(1, "Center Skills no ar", "Abrindo painel no navegador em " + Lancador.Endereco);
            Thread.Sleep(700);
            BeginInvoke((Action)Close);
        }
        catch (Exception e)
        {
            Environment.ExitCode = 1;
            Terminar(2, "Não foi possível iniciar", e is Falha ? e.Message : "Erro inesperado: " + e.Message);
        }
    }

    protected override void OnMouseMove(MouseEventArgs e)
    {
        base.OnMouseMove(e);
        bool b = !botao.IsEmpty && botao.Contains(e.Location), f = fechar.Contains(e.Location);
        if (b != sobreBotao || f != sobreFechar) { sobreBotao = b; sobreFechar = f; Cursor = (b || f) ? Cursors.Hand : Cursors.Default; Invalidate(); }
    }

    protected override void OnMouseDown(MouseEventArgs e)
    {
        base.OnMouseDown(e);
        if (e.Button != MouseButtons.Left) return;
        if (fechar.Contains(e.Location) || (!botao.IsEmpty && botao.Contains(e.Location))) { Close(); return; }
        ReleaseCapture();
        SendMessage(Handle, 0xA1, 2, 0);
    }

    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics;
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.TextRenderingHint = System.Drawing.Text.TextRenderingHint.ClearTypeGridFit;
        g.DrawImageUnscaled(ceu, 0, 0);
        using (var p = Redondo(Cartao, 14))
        {
            using (var br = new SolidBrush(Color.FromArgb(208, 18, 19, 24))) g.FillPath(br, p);
            using (var pen = new Pen(Color.FromArgb(44, 255, 255, 255), 1)) g.DrawPath(pen, p);
        }
        int x = Cartao.X + 32, w = Cartao.Width - 64, y = Cartao.Y + 26;
        Texto(g, "Center Skills", "Segoe UI Semibold", 22f, Color.White, x, y, w);
        Texto(g, "SENA · ORGANIZADOR DE SKILLS", "Consolas", 8.5f, Color.FromArgb(165, 255, 255, 255), x, y + 38, w);
        using (var pen = new Pen(Color.FromArgb(28, 255, 255, 255))) g.DrawLine(pen, x, y + 60, x + w, y + 60);
        Color corTitulo = estado == 2 ? Vermelho : estado == 1 ? Verde : Color.White;
        Texto(g, titulo, "Segoe UI Semibold", 13.5f, corTitulo, x, y + 74, w);
        Texto(g, detalhe, "Segoe UI", 9.5f, Color.FromArgb(190, 255, 255, 255), x, y + 104, w, 66);
        if (estado != 2)
        {
            using (var p = Redondo(new Rectangle(x, y + 178, w, 6), 3))
            using (var br = new SolidBrush(Color.FromArgb(32, 255, 255, 255))) g.FillPath(br, p);
            int lw = Math.Max(8, (int)(w * progresso / 100));
            using (var p = Redondo(new Rectangle(x, y + 178, lw, 6), 3))
            using (var br = new SolidBrush(estado == 1 ? Verde : Color.White)) g.FillPath(br, p);
        }
        if (!botao.IsEmpty)
        {
            using (var p = Redondo(botao, 10))
            {
                using (var br = new SolidBrush(sobreBotao ? Color.FromArgb(42, 255, 255, 255) : Color.FromArgb(22, 255, 255, 255))) g.FillPath(br, p);
                using (var pen = new Pen(Color.FromArgb(120, 255, 255, 255), 1.2f)) g.DrawPath(pen, p);
            }
            Texto(g, "Fechar", "Segoe UI Semibold", 10f, Color.White, botao.X, botao.Y + 9, botao.Width, 22, StringAlignment.Center);
        }
        Texto(g, "✕", "Segoe UI", 10.5f, sobreFechar ? Color.White : Color.FromArgb(145, 255, 255, 255), fechar.X, fechar.Y + 1, fechar.Width, 20, StringAlignment.Center);
    }

    void Texto(Graphics g, string s, string fonte, float tam, Color cor, float x, float y, float w, float h = 0, StringAlignment al = StringAlignment.Near)
    {
        if (string.IsNullOrEmpty(s)) return;
        using (var f = new Font(fonte, tam))
        using (var br = new SolidBrush(cor))
        using (var fmt = new StringFormat { Alignment = al, Trimming = StringTrimming.EllipsisWord })
            g.DrawString(s, f, br, new RectangleF(x, y, w, h <= 0 ? f.Height + 4 : h), fmt);
    }
}

static class Lancador
{
    public static readonly string Porta = Environment.GetEnvironmentVariable("CENTER_SKILLS_PORT") ?? "8842";
    public static string Endereco { get { return "http://127.0.0.1:" + Porta + "/"; } }
    static readonly bool SemNavegador = Environment.GetEnvironmentVariable("CENTER_SKILLS_NO_BROWSER") == "1";

    public static bool Responde()
    {
        try
        {
            var r = (HttpWebRequest)WebRequest.Create(Endereco + "api/health");
            r.Proxy = null;
            r.Timeout = 1500;
            using (var resp = (HttpWebResponse)r.GetResponse())
            using (var sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
            {
                string body = sr.ReadToEnd();
                return resp.StatusCode == HttpStatusCode.OK && body.IndexOf("Center Skills", StringComparison.OrdinalIgnoreCase) >= 0;
            }
        }
        catch { return false; }
    }

    static string AcharNode()
    {
        string[] fixos = {
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"nodejs\node.exe"),
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Programs\nodejs\node.exe")
        };
        foreach (string p in fixos) if (File.Exists(p)) return p;
        string pathEnv = Environment.GetEnvironmentVariable("PATH") ?? "";
        foreach (string dir in pathEnv.Split(';'))
        {
            try
            {
                string cand = Path.Combine(dir.Trim(), "node.exe");
                if (File.Exists(cand)) return cand;
            }
            catch { }
        }
        return null;
    }

    public static void Abrir()
    {
        if (!SemNavegador) Process.Start(new ProcessStartInfo(Endereco) { UseShellExecute = true });
    }

    public static void Executar(Action<string, string> mostrar)
    {
        if (Responde()) { Abrir(); return; }
        string baseDir = AppDomain.CurrentDomain.BaseDirectory.TrimEnd('\\');
        string serverJs = Path.Combine(baseDir, "server.js");
        if (!File.Exists(serverJs)) throw new Falha("Não encontrei o arquivo server.js ao lado de CenterSkills.exe.");
        string nodeExe = AcharNode();
        if (nodeExe == null) throw new Falha("Node.js não encontrado nesta máquina. Instale o Node.js e tente novamente.");

        mostrar("Subindo servidor local", "Iniciando Node.js em modo oculto na porta " + Porta);
        var info = new ProcessStartInfo(nodeExe, "\"" + serverJs + "\"")
        {
            UseShellExecute = false,
            CreateNoWindow = true,
            WindowStyle = ProcessWindowStyle.Hidden,
            WorkingDirectory = baseDir
        };
        info.EnvironmentVariables["PORT"] = Porta;

        var proc = Process.Start(info);
        if (proc == null) throw new Falha("Não foi possível iniciar o processo do Node.js.");

        for (int i = 0; i < 80; i++)
        {
            if (Responde()) { Abrir(); return; }
            if (proc.HasExited)
            {
                if (proc.ExitCode == 3)
                    throw new Falha("A porta " + Porta + " já está ocupada por outro programa. Nenhum processo existente foi encerrado.");
                throw new Falha("O servidor encerrou ao iniciar (código " + proc.ExitCode + ").");
            }
            Thread.Sleep(150);
        }
        throw new Falha("O servidor demorou para responder na porta " + Porta + ".");
    }
}

static class Programa
{
    [STAThread]
    static void Main()
    {
        if (Lancador.Responde()) { Lancador.Abrir(); return; }
        bool primeiro;
        using (new Mutex(true, "Local\\CenterSkills_Sena_" + Lancador.Porta, out primeiro))
        {
            if (!primeiro) return;
            Application.EnableVisualStyles();
            Application.Run(new Janela());
        }
    }
}
