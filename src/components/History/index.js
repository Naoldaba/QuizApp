import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Container,
  Segment,
  Header,
  Statistic,
  Table,
  Button,
  Message,
  Divider,
} from 'semantic-ui-react';
import Swal from 'sweetalert2';

import {
  getQuizHistory,
  getHistoryStats,
  clearQuizHistory,
} from '../../utils';

const formatDate = iso => {
  try {
    return new Date(iso).toLocaleString();
  } catch (e) {
    return iso;
  }
};

const History = ({ goHome }) => {
  const [history, setHistory] = useState(() => getQuizHistory());
  const stats = getHistoryStats(history);

  const handleClear = () => {
    Swal.fire({
      icon: 'warning',
      title: 'Clear history?',
      text: 'This will permanently delete all your saved quiz results.',
      showCancelButton: true,
      confirmButtonText: 'Yes, clear it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#db2828',
    }).then(result => {
      if (result.isConfirmed) {
        clearQuizHistory();
        setHistory([]);
      }
    });
  };

  return (
    <Container>
      <Segment>
        <Header as="h1" textAlign="center" block>
          Your Quiz History
        </Header>

        {history.length === 0 ? (
          <Message info>
            <Message.Header>No quizzes yet</Message.Header>
            <p>
              Play a quiz and your results will show up here so you can track
              your progress over time.
            </p>
          </Message>
        ) : (
          <>
            <Statistic.Group widths="three" size="small">
              <Statistic>
                <Statistic.Value>{stats.gamesPlayed}</Statistic.Value>
                <Statistic.Label>Games Played</Statistic.Label>
              </Statistic>
              <Statistic color="green">
                <Statistic.Value>{stats.bestScore}%</Statistic.Value>
                <Statistic.Label>Best Score</Statistic.Label>
              </Statistic>
              <Statistic color="blue">
                <Statistic.Value>{stats.averageScore}%</Statistic.Value>
                <Statistic.Label>Average Score</Statistic.Label>
              </Statistic>
            </Statistic.Group>

            <Divider />

            <Table celled striped selectable size="large" unstackable>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>Date</Table.HeaderCell>
                  <Table.HeaderCell>Category</Table.HeaderCell>
                  <Table.HeaderCell>Difficulty</Table.HeaderCell>
                  <Table.HeaderCell>Correct</Table.HeaderCell>
                  <Table.HeaderCell>Score</Table.HeaderCell>
                  <Table.HeaderCell>Grade</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {history.map(item => (
                  <Table.Row key={item.id}>
                    <Table.Cell>{formatDate(item.date)}</Table.Cell>
                    <Table.Cell>{item.category}</Table.Cell>
                    <Table.Cell
                      style={{ textTransform: 'capitalize' }}
                    >
                      {item.difficulty}
                    </Table.Cell>
                    <Table.Cell>
                      {item.correctAnswers}/{item.totalQuestions}
                    </Table.Cell>
                    <Table.Cell>{item.score}%</Table.Cell>
                    <Table.Cell>{item.grade}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </>
        )}

        <Divider />

        <div style={{ marginTop: 20 }}>
          <Button
            primary
            content="Back to Home"
            onClick={goHome}
            size="big"
            icon="home"
            labelPosition="left"
            style={{ marginRight: 15, marginBottom: 8 }}
          />
          {history.length > 0 && (
            <Button
              color="red"
              basic
              content="Clear History"
              onClick={handleClear}
              size="big"
              icon="trash"
              labelPosition="left"
              style={{ marginBottom: 8 }}
            />
          )}
        </div>
      </Segment>
      <br />
    </Container>
  );
};

History.propTypes = {
  goHome: PropTypes.func.isRequired,
};

export default History;
