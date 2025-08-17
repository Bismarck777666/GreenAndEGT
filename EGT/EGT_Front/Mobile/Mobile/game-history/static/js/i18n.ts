import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import pageParams from 'common/pageParams'
import translations from './translations.json'

type Language = keyof typeof translations
type Group = keyof typeof translations[Language]

const updateTranslation = (language: Language, group: Group, key: string, value: string) => {
    if (group === 'status' && language !== 'ka') {
        return `${value.slice(0, 1).toUpperCase()}${value.slice(1).toLowerCase()}`
    }

    return value
}

Object.entries(translations).forEach(([language, languageValues]) => {
    Object.entries(languageValues).forEach(([group, groupValues]) => {
        Object.entries(groupValues).forEach(([key, value]) => {
            const translation = updateTranslation(language as Language, group as Group, key, value)

            Object.assign(groupValues, { [key]: translation, [key.toUpperCase()]: translation })
        })
    })
})

i18n.use(initReactI18next) // passes i18n down to react-i18next
    .init({
        resources: translations,
        lng: pageParams.lang,
        fallbackLng: 'en',
        defaultNS: 'general',
        fallbackNS: 'summary',

        interpolation: {
            escapeValue: false, // react already safes from xss
        },
    })

export const formatDate = (date = new Date(), output: 'date' | 'time' | 'both' = 'both') => {
    if (output === 'both') {
        return date.toLocaleString('en-GB')
    }

    return output === 'date' ? date.toLocaleDateString('en-GB') : date.toLocaleTimeString('en-GB')
}

export default i18n
