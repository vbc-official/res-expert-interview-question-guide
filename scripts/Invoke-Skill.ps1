<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-expert-interview-question-guide.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-expert-interview-question-guide'
)

$ErrorActionPreference = 'Stop'
$SkillId = '471'
$SkillSlug = 'res-expert-interview-question-guide'
$RepoUrl = 'https://github.com/vbc-official/res-expert-interview-question-guide.git'

$RequiredInputs = @(
    @{ Field = 'Research Objective'; Detail = 'Key hypotheses to test or decisions riding on the interview.' },
    @{ Field = 'Expert Profile'; Detail = 'Role, seniority, domain tenure, and what they have directly observed.' },
    @{ Field = 'Time Budget'; Detail = 'Call duration (e.g., 30, 45, or 60 minutes).' },
    @{ Field = 'Known Unknowns'; Detail = 'Specific blind spots, unit economics, or workflow steps that public research could not answer.' }
)
$Checklist = @(
    'Hypothesis-to-question mapping table.',
    'Time-boxed interview script with prioritized primary questions and tactical probes.',
    'Compliance and non-leading phrasing check.',
    'Structured post-interview synthesis scorecard.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Preparing High-Leverage Questions for Domain Expert Interviews'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
