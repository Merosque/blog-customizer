import { useEffect, useRef, useState, FormEvent } from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { type ArticleStateType } from 'src/constants/articleProps';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	isOpen: boolean;
	articleState: ArticleStateType; // применённые настройки
	defaultState: ArticleStateType; // дефолтные настройки
	onApply: (values: ArticleStateType) => void;
	onReset: () => void;
	onOpenChange: (newValue: boolean) => void;
};

export const ArticleParamsForm = ({
	isOpen,
	articleState,
	defaultState,
	onApply,
	onReset,
	onOpenChange,
}: ArticleParamsFormProps) => {
	// Локальное состояние формы — ЧЕРНОВИК настроек
	const [formState, setFormState] = useState<ArticleStateType>(articleState);

	// При открытии панели синхронизируем форму с текущими применёнными настройками
	useEffect(() => {
		if (isOpen) {
			setFormState(articleState);
		}
	}, [isOpen, articleState]);

	// Контейнер для клика "вне"
	const rootRef = useRef<HTMLDivElement>(null);

	useOutsideClickClose({
		isOpen,
		rootRef,
		onChange: onOpenChange,
		// здесь onClose можно не передавать — доп. логика нам не нужна
	});

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		// Передаём наверх "черновик" как новые применённые настройки
		onApply(formState);
	};

	const handleReset = (event: FormEvent<HTMLFormElement>) => {
		// предотвращаем стандартный reset, чтобы управлять состоянием самим
		event.preventDefault();
		// Локально сбрасываем форму к дефолтным значениям
		setFormState(defaultState);
		// И говорим приложению тоже сбросить применённые настройки
		onReset();
	};

	const handleArrowClick = () => {
		onOpenChange(!isOpen);
	};

	return (
		<div ref={rootRef}>
			<ArrowButton isOpen={isOpen} onClick={handleArrowClick} />

			<aside
				className={clsx(styles.container, {
					[styles.container_open]: isOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					{/* 
						Здесь позже добавим поля:
						- выбор семейства шрифта
						- размеров
						- цветов и ширины контейнера
						из ui-kit компонентов (Select, RadioGroup и т.п.)
					*/}

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</div>
	);
};
