Attribute VB_Name = "AuraWorkbookNavigator"
Option Explicit

' =============================================================================
' ICAI AURA Study Guide — Module 05 (5.2) Safe Excel VBA Starter
' Purpose:
'   1. BuildSheetIndex : Creates/refreshes an "Index" worksheet with clickable
'      hyperlinks to every visible worksheet.
'   2. AddHomeLinksSafe: Places a "Home" link in cell A1 ONLY if A1 is empty,
'      protecting existing headers/data and skipping protected sheets.
'
' Safety: Always run on a TEST COPY saved as .xlsm first.
' =============================================================================

Private Const INDEX_SHEET_NAME As String = "Index"

Public Sub BuildSheetIndex()
    Dim wb As Workbook
    Dim idxWs As Worksheet
    Dim ws As Worksheet
    Dim rowNum As Long
    Dim skippedHidden As Long

    Set wb = ActiveWorkbook
    If wb Is Nothing Then Exit Sub

    Application.ScreenUpdating = False
    On Error GoTo Cleanup

    ' Reuse existing Index sheet if present; otherwise insert at position 1
    On Error Resume Next
    Set idxWs = wb.Worksheets(INDEX_SHEET_NAME)
    On Error GoTo Cleanup

    If idxWs Is Nothing Then
        Set idxWs = wb.Worksheets.Add(Before:=wb.Worksheets(1))
        idxWs.Name = INDEX_SHEET_NAME
    Else
        If idxWs.ProtectContents Then
            MsgBox "The '" & INDEX_SHEET_NAME & "' sheet is protected. Unprotect it before refreshing.", vbExclamation
            GoTo Cleanup
        End If
        idxWs.Cells.Clear
        idxWs.Move Before:=wb.Worksheets(1)
    End If

    idxWs.Range("A1").Value = "No."
    idxWs.Range("B1").Value = "Worksheet Name"
    idxWs.Range("C1").Value = "Visibility"
    idxWs.Range("A1:C1").Font.Bold = True

    rowNum = 2
    For Each ws In wb.Worksheets
        If ws.Name <> INDEX_SHEET_NAME Then
            If ws.Visible = xlSheetVisible Then
                idxWs.Cells(rowNum, 1).Value = rowNum - 1
                idxWs.Hyperlinks.Add _
                    Anchor:=idxWs.Cells(rowNum, 2), _
                    Address:="", _
                    SubAddress:="'" & Replace(ws.Name, "'", "''") & "'!A1", _
                    TextToDisplay:=ws.Name
                idxWs.Cells(rowNum, 3).Value = "Visible"
                rowNum = rowNum + 1
            Else
                skippedHidden = skippedHidden + 1
            End If
        End If
    Next ws

    idxWs.Columns("A:C").AutoFit
    MsgBox "Index updated for " & (rowNum - 2) & " visible sheets." & vbCrLf & _
           "Skipped hidden sheets: " & skippedHidden, vbInformation

Cleanup:
    Application.ScreenUpdating = True
End Sub

Public Sub AddHomeLinksSafe()
    Dim wb As Workbook
    Dim idxWs As Worksheet
    Dim ws As Worksheet
    Dim addedCount As Long
    Dim skippedOccupied As Long
    Dim skippedProtected As Long

    Set wb = ActiveWorkbook
    If wb Is Nothing Then Exit Sub

    On Error Resume Next
    Set idxWs = wb.Worksheets(INDEX_SHEET_NAME)
    On Error GoTo 0

    If idxWs Is Nothing Then
        MsgBox "Run BuildSheetIndex first so '" & INDEX_SHEET_NAME & "' exists.", vbExclamation
        Exit Sub
    End If

    Application.ScreenUpdating = False
    For Each ws In wb.Worksheets
        If ws.Name <> INDEX_SHEET_NAME And ws.Visible = xlSheetVisible Then
            If ws.ProtectContents Then
                skippedProtected = skippedProtected + 1
            ElseIf Len(Trim$(CStr(ws.Range("A1").Value))) > 0 Then
                ' Never overwrite existing cell content in A1
                skippedOccupied = skippedOccupied + 1
            Else
                ws.Hyperlinks.Add _
                    Anchor:=ws.Range("A1"), _
                    Address:="", _
                    SubAddress:="'" & INDEX_SHEET_NAME & "'!A1", _
                    TextToDisplay:="Home"
                addedCount = addedCount + 1
            End If
        End If
    Next ws
    Application.ScreenUpdating = True

    MsgBox "Home link summary:" & vbCrLf & _
           "- Added in empty A1: " & addedCount & vbCrLf & _
           "- Skipped (A1 occupied): " & skippedOccupied & vbCrLf & _
           "- Skipped (protected sheet): " & skippedProtected, vbInformation
End Sub
