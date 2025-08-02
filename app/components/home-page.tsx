"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileAudio, Mic, Zap, BookOpen, Brain, ArrowRight, Play } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import { StaggerContainer } from "./stagger-container"

interface HomePageProps {
  onGetStarted: () => void
}

export default function HomePage({ onGetStarted }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-pink-50/30 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-shape shape-1 absolute w-64 h-64 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl"></div>
        <div className="floating-shape shape-2 absolute w-96 h-96 bg-gradient-to-br from-blue-400/15 to-purple-400/15 rounded-full blur-2xl"></div>
        <div className="floating-shape shape-3 absolute w-48 h-48 bg-gradient-to-br from-pink-400/25 to-orange-400/25 rounded-full blur-lg"></div>
        <div className="floating-shape shape-4 absolute w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-md"></div>
        <div className="floating-shape shape-5 absolute w-80 h-80 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
            <FileAudio className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Slide Scribe
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-200">
            Beta
          </Badge>
          <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
            로그인
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-32">
        <AnimatedSection className="text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-purple-200/50 rounded-full px-4 py-2 mb-8 shadow-sm">
            <Zap className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">AI 기반 강의 노트 자동화</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            수업 녹음을{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              스마트하게
            </span>
            <br />
            정리하세요
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Slide Scribe는 수업 녹음과 슬라이드 타이밍을 동시에 기록하여, AI가 각 슬라이드별 강의 내용을 자동으로
            정리해드립니다.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Play className="w-5 h-5 mr-2" />
              무료로 시작하기
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-purple-200 text-purple-700 hover:bg-purple-50 px-8 py-4 text-lg font-semibold"
            >
              데모 보기
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-in" delay={300}>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">10,000+</div>
              <div className="text-gray-600">처리된 강의</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">95%</div>
              <div className="text-gray-600">정확도</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">2,500+</div>
              <div className="text-gray-600">만족한 학생들</div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Features Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">왜 Slide Scribe인가요?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">복잡한 강의 노트 정리를 AI가 대신해드립니다</p>
        </AnimatedSection>

        <StaggerContainer staggerDelay={150} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mic className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">실시간 녹음 & 타이밍</h3>
              <p className="text-gray-600 leading-relaxed">
                수업을 들으면서 동시에 녹음하고 슬라이드별 시간을 기록하세요. 간단한 터치로 다음 슬라이드 타이밍을
                저장할 수 있습니다.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">AI 자동 정리</h3>
              <p className="text-gray-600 leading-relaxed">
                Whisper AI로 음성을 텍스트로 변환하고, LLM이 각 슬라이드별 핵심 내용을 깔끔하게 정리해드립니다.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">체계적인 관리</h3>
              <p className="text-gray-600 leading-relaxed">
                과목별로 녹음 파일과 노트를 체계적으로 관리하고, 언제든지 쉽게 찾아볼 수 있습니다.
              </p>
            </CardContent>
          </Card>
        </StaggerContainer>
      </div>

      {/* How it Works */}
      <div className="relative z-10 bg-white/50 backdrop-blur-sm py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">어떻게 작동하나요?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">3단계로 완성되는 스마트한 강의 노트</p>
          </AnimatedSection>

          <StaggerContainer staggerDelay={200} className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">녹음 & 타이밍</h3>
              <p className="text-gray-600">수업 중 녹음을 시작하고 슬라이드가 바뀔 때마다 타이머 버튼을 눌러주세요</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">AI 분석</h3>
              <p className="text-gray-600">AI가 음성을 텍스트로 변환하고 슬라이드별로 내용을 분석합니다</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">노트 완성</h3>
              <p className="text-gray-600">깔끔하게 정리된 슬라이드별 노트를 확인하고 복습하세요</p>
            </div>
          </StaggerContainer>
        </div>
      </div>

      {/* CTA Section */}
      <AnimatedSection animation="scale-up" className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 py-32 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">지금 바로 시작해보세요</h2>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          더 이상 강의 노트 정리에 시간을 낭비하지 마세요. AI가 도와드립니다.
        </p>
        <Button
          onClick={onGetStarted}
          size="lg"
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-12 py-6 text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          <Play className="w-6 h-6 mr-3" />
          무료로 시작하기
        </Button>
      </AnimatedSection>

      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -30px) rotate(90deg); }
          50% { transform: translate(-20px, 20px) rotate(180deg); }
          75% { transform: translate(-30px, -10px) rotate(270deg); }
        }
        
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(-40px, 30px) rotate(120deg); }
          66% { transform: translate(20px, -40px) rotate(240deg); }
        }
        
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, 40px) scale(1.1); }
        }
        
        @keyframes float4 {
          0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
          25% { transform: translate(20px, -40px) rotate(45deg) scale(0.9); }
          50% { transform: translate(-30px, 10px) rotate(90deg) scale(1.1); }
          75% { transform: translate(10px, 30px) rotate(135deg) scale(0.95); }
        }
        
        @keyframes float5 {
          0%, 100% { transform: translate(0, 0); }
          20% { transform: translate(50px, -20px); }
          40% { transform: translate(-30px, -50px); }
          60% { transform: translate(-50px, 30px); }
          80% { transform: translate(20px, 50px); }
        }
        
        .floating-shape.shape-1 {
          top: 10%;
          left: 10%;
          animation: float1 20s ease-in-out infinite;
        }
        
        .floating-shape.shape-2 {
          top: 60%;
          right: 10%;
          animation: float2 25s ease-in-out infinite;
        }
        
        .floating-shape.shape-3 {
          bottom: 20%;
          left: 20%;
          animation: float3 15s ease-in-out infinite;
        }
        
        .floating-shape.shape-4 {
          top: 30%;
          right: 30%;
          animation: float4 18s ease-in-out infinite;
        }
        
        .floating-shape.shape-5 {
          bottom: 40%;
          right: 50%;
          animation: float5 22s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
