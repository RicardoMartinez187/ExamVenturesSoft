export const environment = {
  production: false,
  apiUrl: 'https://eland-dk.humaneland.net/Examen/AngularApi',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'es', 'fr'],
  pagination: {
    defaultPageSize: 7,
    maxPageSize: 50
  },
  cache: {
    ttl: 300000 // 5 minutes in milliseconds
  }
};
