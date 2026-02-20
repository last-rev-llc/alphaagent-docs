import React from 'react';
import rows from '@site/src/data/version-matrix.json';

type VersionRow = {
  alphaagent: string;
  alphaclaw: string;
  openclaw: string;
  releaseDate: string;
  notes: string;
};

export default function VersionMatrixTable(): React.JSX.Element {
  const data = rows as VersionRow[];

  return (
    <table>
      <thead>
        <tr>
          <th>AlphaAgent</th>
          <th>AlphaClaw</th>
          <th>OpenClaw</th>
          <th>Release date</th>
          <th>Notes</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={`${row.alphaagent}-${row.alphaclaw}-${row.openclaw}`}>
            <td>{row.alphaagent}</td>
            <td>{row.alphaclaw}</td>
            <td>{row.openclaw}</td>
            <td>{row.releaseDate}</td>
            <td>{row.notes}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
