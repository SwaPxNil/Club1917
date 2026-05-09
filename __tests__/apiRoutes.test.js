const express = require('express');
const http = require('http');

const passThrough = (req, res, next) => next();

const buildControllerMocks = (handlerNames) => {
  return handlerNames.reduce((accumulator, handlerName) => {
    accumulator[handlerName] = jest.fn((req, res) => {
      res.status(200).json({ ok: true, handler: handlerName });
    });
    return accumulator;
  }, {});
};

const mountApiApp = () => {
  jest.doMock('../middlewares/auth', () => ({
    authenticate: passThrough,
    optionalAuthenticate: passThrough,
    authorize: () => passThrough,
  }));

  jest.doMock('../middlewares/validator', () => () => passThrough);
  jest.doMock('../middlewares/upload', () => ({
    uploadSingleImage: () => passThrough,
    parseJsonFields: () => passThrough,
  }));

  jest.doMock('../controllers/authController', () => buildControllerMocks([
    'register',
    'login',
    'dashboardLogin',
    'verify2FA',
    'resend2FA',
    'refreshToken',
    'getUserProfile',
    'updateUserProfile',
    'deleteUserAccount',
  ]));

  jest.doMock('../controllers/courseController', () => buildControllerMocks([
    'createCourse',
    'getCourses',
    'getCourse',
    'getMyCourse',
    'updateCourse',
    'deleteCourse',
    'updateCourseStatus',
    'getHandicapRating',
  ]));

  jest.doMock('../controllers/teeTimeController', () => buildControllerMocks([
    'createTeeTime',
    'getTeeTimesForCourse',
    'bookTeeTime',
    'updateTeeTime',
    'deleteTeeTime',
    'getCourseAdminTeeTimes',
  ]));

  jest.doMock('../controllers/coachController', () => buildControllerMocks([
    'createCoach',
    'getCoaches',
    'getCoach',
    'updateCoach',
    'deleteCoach',
    'getCoachLessons',
    'getCoachAvailability',
    'bookCoachLesson',
    'cancelCoachLessonBooking',
  ]));

  jest.doMock('../controllers/caddieController', () => buildControllerMocks([
    'createCaddie',
    'getCaddies',
    'getCaddie',
    'updateCaddie',
    'deleteCaddie',
    'getCaddieAvailability',
    'bookCaddie',
    'cancelCaddieBooking',
  ]));

  jest.doMock('../controllers/bookingController', () => buildControllerMocks([
    'getUserBookings',
    'getRecentUserLessons',
    'getRecentUserCaddies',
    'cancelUserBooking',
    'rateUserBooking',
    'getAllBookings',
    'updateBookingByAdmin',
    'cancelBookingByAdmin',
    'deleteBookingByAdmin',
  ]));

  jest.doMock('../controllers/paymentController', () => buildControllerMocks([
    'getUserPayments',
    'processAdvanceBookingPayment',
    'initiateAdvanceBookingPayment',
    'verifyEsewaPayment',
    'verifyKhaltiPayment',
    'renderEsewaCheckoutPage',
    'handleEsewaSuccessRedirect',
    'handleEsewaFailureRedirect',
    'handleKhaltiReturn',
  ]));

  jest.doMock('../controllers/roundController', () => buildControllerMocks([
    'createRound',
    'getUserRounds',
    'getRound',
    'updateRoundScorecard',
  ]));

  jest.doMock('../controllers/handicapController', () => buildControllerMocks([
    'calculateHandicap',
  ]));

  jest.doMock('../controllers/adminLogController', () => buildControllerMocks([
    'getAdminLogs',
  ]));

  jest.doMock('../controllers/userAdminController', () => buildControllerMocks([
    'getCourseAdmins',
    'createCourseAdmin',
    'updateCourseAdminStatus',
  ]));

  jest.doMock('../controllers/dashboardController', () => buildControllerMocks([
    'getDashboardData',
  ]));

  const app = express();
  app.use(express.json());

  app.use('/api/auth', require('../routes/auth'));
  app.use('/api/courses', require('../routes/course'));
  app.use('/api/tee-times', require('../routes/teeTime'));

  const { coachRouter, coachLessonRouter } = require('../routes/coach');
  app.use('/api/coaches', coachRouter);
  app.use('/api/coach-lessons', coachLessonRouter);

  const { caddieRouter, caddieBookingRouter } = require('../routes/caddie');
  app.use('/api/caddies', caddieRouter);
  app.use('/api/caddies', caddieBookingRouter);

  app.use('/api/bookings', require('../routes/booking'));
  app.use('/api/payments', require('../routes/payment'));
  app.use('/api/rounds', require('../routes/round'));
  app.use('/api/round', require('../routes/round'));
  app.use('/api/handicap', require('../routes/handicap'));
  app.use('/api/admin-logs', require('../routes/adminLog'));
  app.use('/api/super-admin', require('../routes/superAdmin'));
  app.use('/api/dashboard', require('../routes/dashboard'));
  app.use('/api/handicap-rating', require('../routes/handicapRating'));

  return app;
};

const sendRequest = (app, method, path) => {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, () => {
      const { port } = server.address();

      const responseChunks = [];
      const request = http.request({
        hostname: '127.0.0.1',
        port,
        path,
        method: method.toUpperCase(),
        headers: {
          'Content-Type': 'application/json',
        },
      }, (response) => {
        response.on('data', (chunk) => responseChunks.push(chunk));
        response.on('end', () => {
          const bodyText = Buffer.concat(responseChunks).toString('utf8');
          let body = bodyText;

          try {
            body = bodyText ? JSON.parse(bodyText) : {};
          } catch (error) {
            body = bodyText;
          }

          server.close(() => resolve({ status: response.statusCode, body }));
        });
      });

      request.on('error', (error) => {
        server.close(() => reject(error));
      });

      request.end(JSON.stringify({}));
    });

    server.on('error', reject);
  });
};

describe('backend API route smoke tests', () => {
  let app;

  beforeAll(() => {
    jest.resetModules();
    app = mountApiApp();
  });

  const subsystems = [
    {
      name: 'auth management',
      cases: [
        ['post', '/api/auth/register'],
        ['post', '/api/auth/login'],
        ['post', '/api/auth/dashboard-login'],
        ['post', '/api/auth/verify-2fa'],
        ['post', '/api/auth/resend-2fa'],
        ['post', '/api/auth/refresh'],
        ['get', '/api/auth/me'],
        ['put', '/api/auth/me'],
        ['delete', '/api/auth/me'],
      ],
    },
    {
      name: 'course management',
      cases: [
        ['get', '/api/courses'],
        ['post', '/api/courses'],
        ['get', '/api/courses/me'],
        ['get', '/api/courses/course-1'],
        ['put', '/api/courses/course-1'],
        ['delete', '/api/courses/course-1'],
        ['get', '/api/courses/course-1/tee-times'],
        ['post', '/api/courses/course-1/tee-times'],
        ['post', '/api/courses/course-1/tee-times/book'],
        ['get', '/api/courses/course-1/tee-times/course-admin'],
        ['put', '/api/courses/course-1/tee-times/tee-1'],
        ['delete', '/api/courses/course-1/tee-times/tee-1'],
      ],
    },
    {
      name: 'tee time management',
      cases: [
        ['get', '/api/tee-times'],
        ['post', '/api/tee-times'],
        ['post', '/api/tee-times/book'],
        ['get', '/api/tee-times/course-admin'],
        ['put', '/api/tee-times/tee-1'],
        ['delete', '/api/tee-times/tee-1'],
      ],
    },
    {
      name: 'coach management',
      cases: [
        ['get', '/api/coaches'],
        ['post', '/api/coaches'],
        ['get', '/api/coaches/coach-1'],
        ['put', '/api/coaches/coach-1'],
        ['delete', '/api/coaches/coach-1'],
        ['get', '/api/coaches/coach-1/lessons'],
        ['get', '/api/coaches/coach-1/availability'],
        ['post', '/api/coach-lessons/book'],
        ['delete', '/api/coach-lessons/booking-1'],
      ],
    },
    {
      name: 'caddie management',
      cases: [
        ['get', '/api/caddies'],
        ['post', '/api/caddies'],
        ['get', '/api/caddies/caddie-1'],
        ['put', '/api/caddies/caddie-1'],
        ['delete', '/api/caddies/caddie-1'],
        ['get', '/api/caddies/caddie-1/availability'],
        ['post', '/api/caddies/book'],
        ['delete', '/api/caddies/book/booking-1'],
      ],
    },
    {
      name: 'booking management',
      cases: [
        ['get', '/api/bookings'],
        ['get', '/api/bookings/me'],
        ['get', '/api/bookings/me/recent-lessons'],
        ['get', '/api/bookings/me/recent-caddies'],
        ['patch', '/api/bookings/me/booking-1/cancel'],
        ['patch', '/api/bookings/me/booking-1/rate'],
        ['put', '/api/bookings/booking-1'],
        ['delete', '/api/bookings/booking-1'],
        ['patch', '/api/bookings/booking-1/cancel'],
      ],
    },
    {
      name: 'payment management',
      cases: [
        ['get', '/api/payments/me'],
        ['post', '/api/payments/bookings/advance'],
        ['post', '/api/payments/bookings/advance/initiate'],
        ['post', '/api/payments/esewa/verify'],
        ['post', '/api/payments/khalti/verify'],
        ['get', '/api/payments/esewa/checkout/payment-1'],
        ['get', '/api/payments/esewa/success/payment-1'],
        ['get', '/api/payments/esewa/failure/payment-1'],
        ['get', '/api/payments/esewa/success'],
        ['get', '/api/payments/esewa/failure'],
        ['get', '/api/payments/khalti/return'],
      ],
    },
    {
      name: 'round management',
      cases: [
        ['post', '/api/rounds'],
        ['get', '/api/rounds/me'],
        ['get', '/api/rounds/round-1'],
        ['patch', '/api/rounds/round-1/scorecard'],
        ['post', '/api/round'],
        ['get', '/api/round/me'],
        ['get', '/api/round/round-1'],
        ['patch', '/api/round/round-1/scorecard'],
      ],
    },
    {
      name: 'handicap management',
      cases: [
        ['post', '/api/handicap/calculate'],
        ['get', '/api/handicap-rating'],
      ],
    },
    {
      name: 'admin logging',
      cases: [
        ['get', '/api/admin-logs'],
      ],
    },
    {
      name: 'super admin management',
      cases: [
        ['get', '/api/super-admin/course-admins'],
        ['post', '/api/super-admin/course-admins'],
        ['get', '/api/super-admin/logs'],
        ['put', '/api/super-admin/courses/course-1/status'],
        ['patch', '/api/super-admin/course-admins/admin-1/status'],
        ['patch', '/api/super-admin/course-admins/admin-1/activate'],
        ['patch', '/api/super-admin/course-admins/admin-1/deactivate'],
      ],
    },
    {
      name: 'dashboard',
      cases: [
        ['get', '/api/dashboard'],
      ],
    },
  ];

  describe.each(subsystems)('$name', ({ cases }) => {
    test.each(cases)('%s %s responds successfully', async (method, path) => {
      const response = await sendRequest(app, method, path);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({ ok: true });
    });
  });
});