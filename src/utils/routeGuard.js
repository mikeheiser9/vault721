import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';

function RouteGuard({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // const uid = user.uid;
      } else {
        localStorage.removeItem('uid');
      }
    });

    const token = localStorage.getItem('uid');
    authCheck(router.asPath, token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.asPath]);

  function authCheck(url, token) {
    // redirect to login page if accessing a private page and not logged in
    const publicPaths = ['/admin/login'];
    const path = url.split('?')[0];
    if (!token && !publicPaths.includes(path)) {
      if (!path.startsWith('/admin')) {
        setAuthorized(true);
      } else {
        setAuthorized(false);
        router.push({
          pathname: '/admin/login',
          query: { returnUrl: router.asPath },
        });
      }
    } else {
      if (token && path === '/admin/login') {
        const returnUrl = router.query.returnUrl || '/';
        router.push(returnUrl);
      } else {
        setAuthorized(true);
      }
    }
  }
  return authorized && children;
}

export default RouteGuard;
