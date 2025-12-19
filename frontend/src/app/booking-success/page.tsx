import Link from 'next/link';

export default function BookingSuccessPage() {
    return (
        <div className="container section" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h1>Booking Submitted!</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Your booking request has been received and is currently <strong>Pending</strong>.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link href="/activities" className="btn btn-primary">
                    Browse More
                </Link>
                <Link href="/" className="btn btn-outline">
                    Return Home
                </Link>
            </div>
        </div>
    );
}
