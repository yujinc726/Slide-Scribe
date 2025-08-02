"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, Mic, Timer, Play, FileAudio, Clock, Folder, Settings, Search, ArrowLeft } from "lucide-react"

interface Subject {
  id: string
  name: string
  recordingCount: number
  timerCount: number
}

interface Recording {
  id: string
  name: string
  duration: string
  date: string
  size: string
}

interface TimerRecord {
  id: string
  sessionName: string
  slideCount: number
  totalDuration: string
  date: string
}

interface MainAppProps {
  onBackToHome: () => void
}

export default function MainApp({ onBackToHome }: MainAppProps) {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: "1", name: "데이터베이스", recordingCount: 5, timerCount: 3 },
    { id: "2", name: "알고리즘", recordingCount: 8, timerCount: 6 },
    { id: "3", name: "웹프로그래밍", recordingCount: 3, timerCount: 4 },
  ])

  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(subjects[0])
  const [newSubjectName, setNewSubjectName] = useState("")
  const [isAddingSubject, setIsAddingSubject] = useState(false)

  const recordings: Recording[] = [
    { id: "1", name: "3주차 - 관계형 데이터베이스", duration: "1:23:45", date: "2024-03-15", size: "45.2MB" },
    { id: "2", name: "2주차 - SQL 기초", duration: "1:15:30", date: "2024-03-08", size: "38.7MB" },
    { id: "3", name: "1주차 - 데이터베이스 개론", duration: "1:35:20", date: "2024-03-01", size: "52.1MB" },
  ]

  const timerRecords: TimerRecord[] = [
    { id: "1", sessionName: "3주차 타이머 세션", slideCount: 24, totalDuration: "1:20:15", date: "2024-03-15" },
    { id: "2", sessionName: "2주차 타이머 세션", slideCount: 18, totalDuration: "1:12:30", date: "2024-03-08" },
    { id: "3", sessionName: "1주차 타이머 세션", slideCount: 32, totalDuration: "1:28:45", date: "2024-03-01" },
  ]

  const addSubject = () => {
    if (newSubjectName.trim()) {
      const newSubject: Subject = {
        id: Date.now().toString(),
        name: newSubjectName.trim(),
        recordingCount: 0,
        timerCount: 0,
      }
      setSubjects([...subjects, newSubject])
      setNewSubjectName("")
      setIsAddingSubject(false)
      setSelectedSubject(newSubject)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <Button variant="ghost" size="sm" onClick={onBackToHome} className="p-1 hover:bg-gray-100">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <FileAudio className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Slide Scribe</h1>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input placeholder="과목 검색..." className="pl-10 bg-gray-50 border-gray-200" />
          </div>
        </div>

        {/* Subjects List */}
        <div className="flex-1 overflow-hidden">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">과목</h2>
              <Button variant="ghost" size="sm" onClick={() => setIsAddingSubject(true)} className="h-6 w-6 p-0">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {isAddingSubject && (
              <div className="mb-3 space-y-2">
                <Input
                  placeholder="과목명 입력"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addSubject()}
                  className="text-sm"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={addSubject} className="flex-1">
                    추가
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setIsAddingSubject(false)
                      setNewSubjectName("")
                    }}
                    className="flex-1"
                  >
                    취소
                  </Button>
                </div>
              </div>
            )}

            <ScrollArea className="h-[calc(100vh-280px)]">
              <div className="space-y-2">
                {subjects.map((subject) => (
                  <div
                    key={subject.id}
                    onClick={() => setSelectedSubject(subject)}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedSubject?.id === subject.id
                        ? "bg-purple-50 border border-purple-200"
                        : "hover:bg-gray-50 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          selectedSubject?.id === subject.id ? "bg-purple-100" : "bg-gray-100"
                        }`}
                      >
                        <Folder
                          className={`w-4 h-4 ${
                            selectedSubject?.id === subject.id ? "text-purple-600" : "text-gray-600"
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`font-medium truncate ${
                            selectedSubject?.id === subject.id ? "text-purple-900" : "text-gray-900"
                          }`}
                        >
                          {subject.name}
                        </p>
                        <div className="flex gap-3 mt-1">
                          <span className="text-xs text-gray-500">녹음 {subject.recordingCount}개</span>
                          <span className="text-xs text-gray-500">타이머 {subject.timerCount}개</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Settings */}
        <div className="p-4 border-t border-gray-200">
          <Button variant="ghost" className="w-full justify-start text-gray-600">
            <Settings className="w-4 h-4 mr-2" />
            설정
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedSubject ? (
          <>
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{selectedSubject.name}</h1>
                  <p className="text-gray-600 mt-1">
                    녹음 파일 {selectedSubject.recordingCount}개 · 타이머 기록 {selectedSubject.timerCount}개
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                    <Mic className="w-4 h-4 mr-2" />
                    녹음 + 타이머
                  </Button>
                  <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50">
                    <Timer className="w-4 h-4 mr-2" />
                    타이머만
                  </Button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 space-y-6 overflow-auto">
              {/* Recordings Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileAudio className="w-5 h-5 text-purple-600" />
                    녹음 파일
                  </CardTitle>
                  <CardDescription>수업 중 녹음한 오디오 파일들을 관리하세요</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recordings.map((recording) => (
                      <div
                        key={recording.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <FileAudio className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{recording.name}</p>
                            <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                              <span>{recording.duration}</span>
                              <span>{recording.date}</span>
                              <span>{recording.size}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">처리 완료</Badge>
                          <Button variant="ghost" size="sm">
                            <Play className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Timer Records Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-purple-600" />
                    타이머 기록
                  </CardTitle>
                  <CardDescription>슬라이드별 시간 기록을 확인하고 관리하세요</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {timerRecords.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Timer className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{record.sessionName}</p>
                            <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                              <span>{record.slideCount}개 슬라이드</span>
                              <span>{record.totalDuration}</span>
                              <span>{record.date}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">분석 완료</Badge>
                          <Button variant="ghost" size="sm">
                            <Play className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Folder className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">과목을 선택하세요</h3>
              <p className="text-gray-500">좌측에서 과목을 선택하거나 새로운 과목을 추가해보세요</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
