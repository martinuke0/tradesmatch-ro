import { NextPage } from 'next';

const Home: NextPage = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>TradesMatch RO</h1>
      <p>Find reliable electricians, plumbers, and solar installers in Romania.</p>
      <p>Demand is high. Supply is low. We connect them.</p>
      <section>
        <h2>Post a job</h2>
        <form>
          <input placeholder="What do you need? (e.g. electrician)" style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '300px' }} />
          <input placeholder="City" style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '300px' }} />
          <button type="submit" style={{ padding: '0.5rem 1rem' }}>Find a pro</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
