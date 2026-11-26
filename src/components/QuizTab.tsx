'use client';

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { WasteBinIcon } from '@/components/WasteBinIcon';
import { pickQuizQuestions } from '@/lib/waste-utils';
import type { WasteBin, WasteBinId, WasteItem } from '@/types/waste';

interface QuizTabProps {
  bins: WasteBin[];
  items: WasteItem[];
}

const QUIZ_LENGTH = 8;

export function QuizTab({ bins, items }: QuizTabProps) {
  const [questions, setQuestions] = useState<WasteItem[]>(() =>
    pickQuizQuestions(items, QUIZ_LENGTH)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedBinId, setSelectedBinId] = useState<WasteBinId | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const binMap = useMemo(() => {
    const map = new Map<WasteBinId, WasteBin>();
    bins.forEach((b) => map.set(b.id, b));
    return map;
  }, [bins]);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedBinId !== null;
  const isCorrect = hasAnswered && currentQuestion && selectedBinId === currentQuestion.bin_id;

  const handleChooseBin = (binId: WasteBinId) => {
    if (hasAnswered || !currentQuestion) return;
    setSelectedBinId(binId);
    if (binId === currentQuestion.bin_id) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= totalQuestions) {
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedBinId(null);
    }
  };

  const handleRestart = () => {
    setQuestions(pickQuizQuestions(items, QUIZ_LENGTH));
    setCurrentIndex(0);
    setSelectedBinId(null);
    setScore(0);
    setIsFinished(false);
  };

  if (totalQuestions === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
        Belum ada data benda untuk memulai kuis.
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    let summaryText = 'Terus berlatih supaya makin terbiasa memilah dari rumah!';
    if (score === totalQuestions) {
      summaryText = 'Sempurna! Semua benda berhasil dipilah ke wadah yang tepat.';
    } else if (score >= 6) {
      summaryText = 'Mantap! Pemahamanmu tentang lima wadah sampah sudah sangat baik.';
    }

    return (
      <div className="rounded-2xl border-2 border-emerald-200 bg-white p-6 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Award className="h-8 w-8" />
        </div>
        <h2 className="mt-3 text-xl font-extrabold text-slate-900">Kuis Selesai!</h2>
        <p className="mt-1 text-sm text-slate-600">{summaryText}</p>

        <div className="mx-auto mt-5 max-w-xs rounded-2xl bg-emerald-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Skor Akhir</p>
          <p className="mt-1 text-4xl font-extrabold text-emerald-900">
            {score} <span className="text-xl font-semibold text-emerald-700">/ {totalQuestions}</span>
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-700">Akurasi {percentage}%</p>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"
        >
          <RotateCcw className="h-4 w-4" />
          Main Putaran Baru (8 Soal Acak)
        </button>
      </div>
    );
  }

  const correctBin = binMap.get(currentQuestion.bin_id);
  const progressPercent = ((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100;

  return (
    <div className="space-y-4">
      {/* Header Progress & Skor */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between text-xs font-bold text-slate-600 sm:text-sm">
          <span>
            Soal {currentIndex + 1} dari {totalQuestions}
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-emerald-800">
            Skor: {score}
          </span>
        </div>
        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Kartu Soal */}
      <div className="rounded-2xl border-2 border-emerald-200 bg-white p-5 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
          Benda ini masuk wadah mana?
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {currentQuestion.nama}
        </h2>
        {currentQuestion.catatan_kondisi && (
          <p className="mt-2 text-xs text-slate-500">{currentQuestion.catatan_kondisi}</p>
        )}
      </div>

      {/* Pilihan 5 Wadah */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {bins.map((bin, index) => {
          const isPicked = selectedBinId === bin.id;
          const isAnswer = currentQuestion.bin_id === bin.id;

          let cardClass = 'border-slate-200 bg-white hover:border-slate-300';
          if (hasAnswered) {
            if (isAnswer) {
              cardClass = 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500';
            } else if (isPicked) {
              cardClass = 'border-red-500 bg-red-50 ring-2 ring-red-400';
            } else {
              cardClass = 'border-slate-200 bg-slate-50 opacity-55';
            }
          }

          return (
            <button
              key={bin.id}
              type="button"
              disabled={hasAnswered}
              onClick={() => handleChooseBin(bin.id)}
              className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center transition ${
                index === 4 ? 'col-span-2 sm:col-span-1' : ''
              } ${cardClass}`}
            >
              <WasteBinIcon
                colorHex={bin.warna_hex}
                isOpen={hasAnswered && isAnswer}
                className="mb-1.5 h-11 w-10"
              />
              <span className="text-xs font-bold text-slate-900 sm:text-sm">{bin.nama}</span>
              <span
                className="mt-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold text-white"
                style={{ backgroundColor: bin.warna_hex }}
              >
                {bin.warna_nama}
              </span>
            </button>
          );
        })}
      </div>

      {/* Umpan Balik Jawaban */}
      {hasAnswered && correctBin && (
        <div
          className={`rounded-2xl border-2 p-4 ${
            isCorrect ? 'border-emerald-300 bg-emerald-50' : 'border-red-200 bg-red-50'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-900">
                {isCorrect
                  ? `Benar! Masuk wadah ${correctBin.nama} (${correctBin.warna_nama}).`
                  : `Belum tepat. Yang benar adalah ${correctBin.nama} (${correctBin.warna_nama}).`}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {currentQuestion.cara_membuang}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            {currentIndex + 1 >= totalQuestions ? 'Lihat Skor Akhir' : 'Soal Berikutnya'}
          </button>
        </div>
      )}
    </div>
  );
}
