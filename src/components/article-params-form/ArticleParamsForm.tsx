import { useEffect, useRef, useState, FormEvent } from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import {
	type ArticleStateType,
	type OptionType,
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

import styles from './ArticleParamsForm.module.scss';
import { Separator } from 'src/ui/separator';

type ArticleParamsFormProps = {
	isOpen: boolean;
	articleState: ArticleStateType; // применённые настройки статьи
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
	// Локальное состояние формы — черновик
	const [formState, setFormState] = useState<ArticleStateType>(articleState);

	// При открытии панели подтягиваем актуальные применённые настройки
	useEffect(() => {
		if (isOpen) {
			setFormState(articleState);
		}
	}, [isOpen, articleState]);

	// Для закрытия по клику вне панели
	const rootRef = useRef<HTMLDivElement>(null);

	useOutsideClickClose({
		isOpen,
		rootRef,
		onChange: onOpenChange,
	});

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onApply(formState);
	};

	const handleReset = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		// сброс локальной формы
		setFormState(defaultState);
		// сброс применённых настроек
		onReset();
	};

	const handleArrowClick = () => {
		onOpenChange(!isOpen);
	};

	// Хэндлеры отдельных полей
	const handleFontFamilyChange = (option: OptionType) => {
		setFormState((prev) => ({ ...prev, fontFamilyOption: option }));
	};

	const handleFontSizeChange = (option: OptionType) => {
		setFormState((prev) => ({ ...prev, fontSizeOption: option }));
	};

	const handleFontColorChange = (option: OptionType) => {
		setFormState((prev) => ({ ...prev, fontColor: option }));
	};

	const handleBackgroundColorChange = (option: OptionType) => {
		setFormState((prev) => ({ ...prev, backgroundColor: option }));
	};

	const handleContentWidthChange = (option: OptionType) => {
		setFormState((prev) => ({ ...prev, contentWidth: option }));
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
					{/* Шрифт */}
					<Select
						title='шрифт'
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						placeholder='Выберите шрифт'
						onChange={handleFontFamilyChange}
					/>

					{/* Размер шрифта */}
					<RadioGroup
						title='размер шрифта'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						name='font-size-options'
						onChange={handleFontSizeChange}
					/>

					{/* Цвет текста */}
					<Select
						title='цвет текста'
						options={fontColors}
						selected={formState.fontColor}
						placeholder='Выберите цвет текста'
						onChange={handleFontColorChange}
					/>

					<Separator />

					{/* Цвет фона */}
					<Select
						title='цвет фона'
						options={backgroundColors}
						selected={formState.backgroundColor}
						placeholder='Выберите цвет фона'
						onChange={handleBackgroundColorChange}
					/>

					{/* Ширина контента */}
					<Select
						title='ширина контента'
						options={contentWidthArr}
						selected={formState.contentWidth}
						placeholder='Выберите ширину контента'
						onChange={handleContentWidthChange}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</div>
	);
};
