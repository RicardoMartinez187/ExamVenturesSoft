export const environment = {
  production: true,
  apiUrl: 'https://eland-dk.humaneland.net/Examen/AngularApi',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'es', 'fr'],
  pagination: {
    defaultPageSize: 7,
    maxPageSize: 50
  },
  cache: {
    ttl: 600000 // 10 minutes in milliseconds
  }
};
