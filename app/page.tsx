"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Mic, 
  FileText, 
  Sparkles, 
  Clock, 
  Search, 
  FolderOpen,
  ArrowRight,
  PlayCircle,
  BookOpen,
  CheckCircle,
  Zap,
  Users
} from "lucide-react"
import { motion } from "framer-motion"

export default function LandingPage() {
  const features = [
    {
      icon: <Mic className="w-6 h-6" />,
      title: "원클릭 동기화",
      description: "강의 중 슬라이드가 바뀔 때마다 버튼 하나로 정확한 타임스탬프 기록",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "AI 자동 요약",
      description: "Whisper AI와 LLM을 활용한 정확한 전사 및 핵심 내용 자동 정리",
      gradient: "from-pink-500 to-purple-500"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "스마트 노트",
      description: "핵심 개념, 중요 용어, 예상 시험 문제까지 AI가 자동으로 생성",
      gradient: "from-purple-600 to-pink-500"
    },
    {
      icon: <FolderOpen className="w-6 h-6" />,
      title: "체계적 관리",
      description: "과목별 폴더로 모든 강의 녹음과 노트를 한 곳에서 관리",
      gradient: "from-pink-600 to-pink-500"
    }
  ]

  const benefits = [
    {
      icon: <Clock className="w-5 h-5" />,
      text: "복습 시간 70% 단축"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: "시험 대비 효율성 극대화"
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      text: "놓친 내용 없이 완벽 정리"
    }
  ]

  const steps = [
    {
      number: "01",
      title: "PDF 업로드",
      description: "강의 자료를 업로드하고 녹음을 시작하세요"
    },
    {
      number: "02",
      title: "슬라이드 동기화",
      description: "교수님이 슬라이드를 넘길 때마다 버튼 클릭"
    },
    {
      number: "03",
      title: "AI 자동 처리",
      description: "녹음이 끝나면 AI가 자동으로 전사하고 요약합니다"
    },
    {
      number: "04",
      title: "스마트 노트 확인",
      description: "정리된 노트로 효율적인 학습을 시작하세요"
    }
  ]

  return (
    <div className="min-h-screen hero-gradient">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 gradient-purple-pink rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">Slide-Scribe</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <Link href="/login">
              <Button variant="ghost" className="hover:text-purple-600">
                로그인
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="gradient-purple-pink text-white hover:gradient-purple-pink-hover">
                무료로 시작하기
              </Button>
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-8"
          >
            <Badge className="mx-auto gradient-purple-pink text-white border-0 px-4 py-1">
              <Sparkles className="w-3 h-3 mr-1" />
              AI 기반 강의 노트 자동화
            </Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              강의 녹음을
              <span className="gradient-text"> 완벽한 노트</span>로
              <br />
              변환하세요
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Slide-Scribe는 강의 녹음과 슬라이드를 자동으로 동기화하고,
              AI가 핵심 내용을 정리해 시험 대비에 최적화된 스마트 노트를 만들어드립니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/signup">
                <Button size="lg" className="gradient-purple-pink text-white hover:gradient-purple-pink-hover text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                  무료로 시작하기
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full border-2 hover:border-purple-500 hover:text-purple-600">
                <PlayCircle className="mr-2 w-5 h-5" />
                데모 영상 보기
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-2 text-gray-600"
                >
                  <div className="text-purple-500">{benefit.icon}</div>
                  <span className="text-sm font-medium">{benefit.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hero Image/Demo */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-20 relative"
          >
            <div className="relative mx-auto max-w-5xl">
              <div className="absolute inset-0 gradient-purple-pink opacity-10 blur-3xl"></div>
              <Card className="overflow-hidden shadow-2xl border-0 bg-white/90 backdrop-blur">
                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Slide Thumbnails */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-gray-700 mb-3">슬라이드</h3>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className={`p-4 rounded-lg border-2 ${i === 1 ? 'border-purple-500 bg-purple-50' : 'border-gray-200'}`}>
                          <div className="aspect-video bg-gray-100 rounded mb-2"></div>
                          <p className="text-sm font-medium">Slide {i}</p>
                        </div>
                      ))}
                    </div>
                    
                    {/* Transcript */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-gray-700 mb-3">전사 내용</h3>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-600">
                            <span className="text-purple-600 font-medium">[00:15]</span> 오늘은 머신러닝의 기초 개념에 대해 알아보겠습니다...
                          </p>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                          <p className="text-sm text-gray-600">
                            <span className="text-purple-600 font-medium">[01:32]</span> 지도학습은 레이블이 있는 데이터를 사용하여...
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Smart Notes */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-gray-700 mb-3">스마트 노트</h3>
                      <Card className="p-4 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                        <h4 className="font-semibold text-purple-700 mb-2">핵심 요약</h4>
                        <p className="text-sm text-gray-600 mb-3">지도학습은 입력과 출력의 관계를 학습하는 방법...</p>
                        
                        <h4 className="font-semibold text-purple-700 mb-2">주요 용어</h4>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="secondary">지도학습</Badge>
                          <Badge variant="secondary">레이블</Badge>
                          <Badge variant="secondary">훈련 데이터</Badge>
                        </div>
                        
                        <h4 className="font-semibold text-purple-700 mb-2">예상 문제</h4>
                        <p className="text-sm text-gray-600">Q: 지도학습과 비지도학습의 차이점은?</p>
                      </Card>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              강의 노트 정리의 <span className="gradient-text">새로운 기준</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              복잡한 강의 내용도 AI가 체계적으로 정리해 학습 효율을 극대화합니다
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white/80 backdrop-blur">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-white mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gradient-to-b from-purple-50/50 to-pink-50/50">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              간단한 <span className="gradient-text">4단계</span>로 시작하세요
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              복잡한 설정 없이 바로 사용할 수 있습니다
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full">
                    <div className="w-full h-0.5 bg-gradient-to-r from-purple-300 to-pink-300"></div>
                  </div>
                )}
                <div className="text-center">
                  <div className="mx-auto w-24 h-24 rounded-full gradient-purple-pink flex items-center justify-center text-white text-2xl font-bold mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-purple-pink rounded-3xl p-12 text-center text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                지금 시작하세요
              </h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                매 강의마다 놓치는 내용 없이 완벽한 노트를 만들어보세요.
                첫 달은 완전 무료입니다.
              </p>
              <Link href="/signup">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg">
                  무료로 시작하기
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              
              <div className="mt-8 flex items-center justify-center gap-4 text-white/80">
                <Users className="w-5 h-5" />
                <span>이미 10,000명의 학생들이 사용 중</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-100">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 gradient-purple-pink rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Slide-Scribe</span>
            </div>
            
            <div className="flex gap-6 text-sm text-gray-600">
              <Link href="/privacy" className="hover:text-purple-600">개인정보처리방침</Link>
              <Link href="/terms" className="hover:text-purple-600">이용약관</Link>
              <Link href="/contact" className="hover:text-purple-600">문의하기</Link>
            </div>
          </div>
          
          <div className="mt-8 text-center text-sm text-gray-500">
            © 2024 Slide-Scribe. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
