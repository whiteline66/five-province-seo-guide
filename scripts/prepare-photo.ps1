param(
  [Parameter(Mandatory = $true)]
  [string]$InputPath,

  [Parameter(Mandatory = $true)]
  [string]$OutputPath,

  [int]$MaxWidth = 1600,

  [long]$Quality = 82
)

Add-Type -AssemblyName System.Drawing

$resolvedInput = (Resolve-Path -LiteralPath $InputPath).Path
$resolvedOutput = [System.IO.Path]::GetFullPath($OutputPath)
$outputDirectory = [System.IO.Path]::GetDirectoryName($resolvedOutput)
if (-not (Test-Path -LiteralPath $outputDirectory)) {
  New-Item -ItemType Directory -Force -Path $outputDirectory | Out-Null
}

$source = [System.Drawing.Image]::FromFile($resolvedInput)
try {
  $targetWidth = [Math]::Min($source.Width, $MaxWidth)
  $scale = $targetWidth / $source.Width
  $targetHeight = [Math]::Max(1, [int][Math]::Round($source.Height * $scale))

  $bitmap = New-Object System.Drawing.Bitmap($targetWidth, $targetHeight)
  try {
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    try {
      $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $graphics.DrawImage($source, 0, 0, $targetWidth, $targetHeight)
    } finally {
      $graphics.Dispose()
    }

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
      Where-Object { $_.MimeType -eq 'image/jpeg' } |
      Select-Object -First 1
    $encoderParameters = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParameters.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
      [System.Drawing.Imaging.Encoder]::Quality,
      $Quality
    )

    $bitmap.Save($resolvedOutput, $jpegCodec, $encoderParameters)
  } finally {
    $bitmap.Dispose()
    $encoderParameters.Dispose()
  }
} finally {
  $source.Dispose()
}

$outputInfo = Get-Item -LiteralPath $resolvedOutput
[PSCustomObject]@{
  Input = $resolvedInput
  Output = $resolvedOutput
  Width = $targetWidth
  Height = $targetHeight
  Bytes = $outputInfo.Length
} | Format-List
