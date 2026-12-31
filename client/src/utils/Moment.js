import React from 'react';
import moment from 'moment';

// Minimal replacement for react-moment, whose UMD bundle crashes at load
// time in this webpack 4 / react-scripts 2 setup
// ("Super expression must either be null or a function", because it reads
// React.default.Component). Only the `format` + children usage in this
// codebase is supported.
const Moment = ({ format, children }) => (
  <time dateTime={children}>{moment(children).format(format)}</time>
);

export default Moment;
