import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	type ArticleStateType,
} from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	// Состояние ПРИМЕНЁННЫХ настроек статьи
	const [articleState, setArticleState] =
		useState<ArticleStateType>(defaultArticleState);

	// Состояние открытия/закрытия сайдбара
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': articleState.fontFamilyOption.value,
					'--font-size': articleState.fontSizeOption.value,
					'--font-color': articleState.fontColor.value,
					'--container-width': articleState.contentWidth.value,
					'--bg-color': articleState.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				isOpen={isSidebarOpen}
				articleState={articleState}
				defaultState={defaultArticleState}
				// применение настроек из формы
				onApply={setArticleState}
				// сброс к дефолту
				onReset={() => setArticleState(defaultArticleState)}
				// изменение состояния открытия (для стрелки и клика вне)
				onOpenChange={setIsSidebarOpen}
			/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
