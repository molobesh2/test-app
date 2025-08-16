
import React, { useState, useCallback } from 'react';
import { generateImageFromPrompt } from './services/geminiService';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import GenerateButton from './components/GenerateButton';
import ImageDisplay from './components/ImageDisplay';
import LoadingState from './components/LoadingState';
import ImageUploader from './components/ImageUploader';

const INITIAL_PROMPT = `Основной стиль:
Черно-белый эскиз, графика, с акцентом на контраст света и тени, в стиле темного фэнтези.
Сцена:
Задний план: Монументальная каменная арка, простой формы, без двери. Из арки льется ослепительно белый, почти бесплотный свет.
Передний план: Абсолютно темное пространство внутри арки, которое ощущается как небытие, пустота.
Персонаж (Маг):
Фигура: Мужская фигура, на вид около 40 лет. Стоит уверенно в центре темного пространства.
Одеяние: На нем просторный черный балахон с глубоким капюшоном, полностью скрывающим лицо. Видны только кисти рук.
Поза: Правая рука поднята вверх.
Ключевой объект (Фонарь):
Внешний вид: Старинный металлический фонарь в руке Мага.
Пламя: Фонарь не просто светит, а горит снаружи ярким оранжевым (или фиолетовым) пламенем, языки которого поднимаются вверх.
Источник света: Внутри фонаря находится яркая сфера света, похожая на шаровую молнию. У сферы яркое белое ядро и фиолетовое (или оранжевое) свечение вокруг него.
Эффекты и атмосфера:
Освещение: Свет от фонаря — единственный источник освещения в темном пространстве. Он выхватывает из небытия бесформенные сгустки разноцветных энергий.
Энергии: Эти энергии не имеют четкой формы, они похожи на цветной дым, туманности или потоки света, клубящиеся вокруг Мага. Цвета энергий — разнообразные: синий, зеленый, красный, но приглушенные, чтобы не отвлекать от основного оранжевого/фиолетового свечения фонаря.`;

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>(INITIAL_PROMPT);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceImage, setReferenceImage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const generatedImageUrl = await generateImageFromPrompt(prompt, referenceImage);
      setImageUrl(generatedImageUrl);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error('Generation failed:', errorMessage);
      setError(`Failed to generate image. Please check your API key and try again. Details: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading, referenceImage]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col space-y-4">
              <PromptInput value={prompt} onChange={(e) => setPrompt(e.target.value)} disabled={isLoading} />
              <ImageUploader onImageUpload={setReferenceImage} disabled={isLoading} />
              <GenerateButton onClick={handleGenerate} disabled={isLoading || !prompt} />
            </div>
            
            <div className="flex items-center justify-center bg-slate-800/50 rounded-lg p-4 min-h-[300px] md:min-h-0 border border-slate-700">
              {isLoading && <LoadingState />}
              {error && <div className="text-red-400 text-center">{error}</div>}
              {imageUrl && !isLoading && !error && <ImageDisplay src={imageUrl} prompt={prompt} />}
              {!isLoading && !imageUrl && !error && (
                <div className="text-center text-slate-400">
                  <p>Your generated art will appear here.</p>
                  <p className="text-sm mt-2">Click "Generate Art" to begin.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
