import React from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/product/ProductGrid';
import './homepage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* 2. Hero Section */}
      <section className="hero-section">
        <div className="container flex align-center">
          <div className="hero-content">
            <span className="badge">Plexus Telesolutions Pvt. Ltd.</span>
            <h1>Securing Your Future With <span className="text-primary">Intelligence</span></h1>
            <p>India's leading provider of advanced telecom and security solutions. We design, install, and maintain state-of-the-art systems for your safety.</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">Shop Products <i className="ri-arrow-right-line"></i></Link>
              <Link to="/contact" className="btn btn-outline">Get Free Quote</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800" alt="Security Camera" />
          </div>
        </div>
      </section>

      {/* 3. Brand Alliance Strip */}
      <section className="alliance-strip">
        <div className="container">
          <div className="alliance-logos">
            <i className="ri-shield-check-fill" title="Partner 1"></i>
            <i className="ri-broadcast-line" title="Partner 2"></i>
            <i className="ri-vidicon-line" title="Partner 3"></i>
            <i className="ri-base-station-line" title="Partner 4"></i>
            <i className="ri-router-line" title="Partner 5"></i>
          </div>
        </div>
      </section>

      {/* 4. Stats Bar */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h2>29+</h2>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h2>5000+</h2>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h2>150+</h2>
              <p>Security Experts</p>
            </div>
            <div className="stat-item">
              <h2>24/7</h2>
              <p>Tech Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Categories Grid */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Our Specializations</h2>
          <div className="category-grid">
            {[
              { name: 'CCTV Cameras', img: 'data:image/jpeg;base64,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' },
              { name: 'Intercom Systems', img: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTEhMWFhUXGBgXGRYYGBobGhodGx0WGBgdGxcYHiggGholGx0YIjEhJSkrLi4uHR8zODMsNygtLisBCgoKDg0OGxAQGy4lHyU1LSs1NSsrLS8rLy0uNy01LS03LS8tLTUtKy0tKy0tKy0tMC01Li0tLS0tLS0tLS0tLf/AABEIANAA8gMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABAUDBgcCCAH/xABFEAACAQIEAgcEBwcCBAcBAAABAhEAAwQSITEFQQYTIlFhcYEHMpGhFEKSscHR8CMzUmJyguGiskPC0vEVF0Rjc5PDFv/EABkBAQADAQEAAAAAAAAAAAAAAAABAgMEBf/EACgRAQACAgAGAAUFAAAAAAAAAAABAgMRBBIhMUFRE3GBofAUImHB0f/aAAwDAQACEQMRAD8A7jSlKBSlKBSlKBSlKBXm5cCgsxAA1JJgDzJrQ+mPtJtYZmtYdRdurIZif2aHu01YjmBEd86Vyzi/SnEYppvXGbuXZR5KNPXeo2O0cT6f4GzIFw3WHK2JH2jC/OqhfapYn9zcjvlZ+H+a44bleesptOn0hwHpDYxak2W1HvIdGXzHd4jSrWvmrg/EryXV6gkXGIRQDGYsQAvqY+VbmcD0gGvVn/7bf/XUodipXGW6TcZwvaxFi7kB1JXMvlmEgVfdH/avZukLfXKe9fxFB0ilYcJikuKHtsGU8wazUClKUClKUClKUClKUClKUClKUClKUClKUClKUClKUCtf6fcUbDcPxF5CQwUKpG4Nxltg+hafStgqt6ScJGLwt7Dkx1iFQe5t1PowB9KD5hfEV5tXa8cQwlyzce1dUrctsVZTyI+8HcHmCDUdDVVlgbtYHv1hsI9xxbtI1x22RFLMfIDWun9DPZDccrd4icibjDq3aP8A8jroo8FJPiNqlCF7IujL4nELinUixZaVJ/4lwbBe8KdSe8Ad8d4rFhcMltFt21VEUBVVQAABsABsKy1KCtW6T9AcHjAWa31d3cXbYCtPewGj+vxFbTSg4bdHEOB3gXPWYcmBcE5G8HH1W/QJrrHRjpJZxtvPbMMPeSdR+Y8as8bhLd1Gt3UDowhlYSCK4t0h4JiOCYhcThmZsKzeJ6sn6r96nkefnuHcKVT9F+kFvG2RdtkTpmWfdP5dxq4oFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoNW6X9A8JxCGuhkugQL1sgNHcQQVYeY01gitVwnsTwwcG5ibzp/AAqT4FgCY8oPjXU6UFXwLo7hcGmTDWUtjmQJZv6nMs3qTVpSlApSlApSlArBjcIl221q6odHBVlOxBrPSg4bftX+AY8ES2EunsEnQjmjHkw7/I99dp4bjkv2lu2zKOJH5HxG1Q+k3AbWNw74e8NGGjDdW5MPEVy72fccu8Nxj8NxhgZoVjtr7rgn6rCP0KDs1KUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFV3GONWcMoN1tT7qjVm74H4nSvzpBxm3hLLXbnLRV5sxmFH60EmuK8T4xdv3Wu3DLN8FHJVHID/O5oOrWumdk/UcfZ/Osx6YYYe8zL4kfkTXEr3FGHOoeKx7Zc7k/yr3n8qD6HXj2FJj6RanQwXA386k2eIWn9y7bbydT9xr546J9KLlq51bGbbdo+DGNj6bbVA6V8T+k4gtuigInkNz6mT8KD6eVgdjNftfJtu8y+6zL5Ej7qm2uPYtfdxWIHleuf9VB9S0r5nsdN+Ip7uMvf3EN/uBqdZ9pvFF/9QG/qt2/wUUH0VWge1zop9Kw/0m12cRhwWB17SDVl0+I9e+tBse13iK7iw/nbI/2sKnp7aMTEPhbLeTOPkZoLv2Ze0br2XC4iAcoVH5kgRDefI+Q8a6nXylxFiLgxdhMiXGY5FMi20mUJ8oImNCK6hwX2yW0tBMVbuO6wM9uO1pqSGI18ee+lB12laXY9peEYDMl5fNVP+1jWf/zJ4aGCvichPJkcfE5YA86DbaVrNj2gcMfbHWB4M2U/Boqxw3SXBXPcxeHbyuofxoLWlYrWIRtVdW8iD91ZaBSlKBSlKBSlKBSlKBSlKBXi9dCqWYgKoJJOwA1JPhFe6557S+NliMDaO8NeI7t1T10Y+EDYmg1XpRxpsdfLiRZSVtL4c2I/ibfygcqo8dCiroWAi1r+IBu3Mo2oIlizM3H0Ua1TY3Fl2LHQDQDuFWHSHGCRZT3V38TVIwkhfjQZsOxAJBCu/ZUkwASOZ8BJqScFky21IYwq9kyJgRqK/MFZLPnNpLlpIks0AGdfdIO8D0q44LhyzljIy8thmPPbkPDuqI3NtQyvk5dz6TD0ew2WRiHDQJDId+ehUffUdujls+7iV9Vj8at8dcyrGkQIYaa93ear7YXmJ9Jrrjh9w57cVyzpg/8A4+8RK3LRH9RHyiot/opil3QHyYf80VsbXMPp2MojWBqT5/Cq3G3lBPVs0cu0fu5VX4ErfqoUlzgOJGpst6QfkDUO5gbo3tXB5ow/CtlwN682puMBMenM6gz/AN6kY7i12yjZbslhAPd9x8diKpbFMNaZos0TE25U6kMBI8SOR9J9ah8NuM7Be7tE+W3zithuW7K2+0Xz+CyI895mvfA+GgWy4ADXDInuH+ZrGJaxO1hhsRprWs4q8XZmPMz+Q+FXvGXZLeUqAWEaGZ740ECIHrVnh+AYM2bea5N4++ATC6eB1100qaxNuyk5IiNy0g1jdQdxW43OjNrkzj1H4inEOhWQgLeBMTyO/qKvNJidIjNWWlqgBkCD3jSr/orjb/XjLeuhRJYC48RsNJjcisWO4CbaMxuCF5QR6b1P6NYEraa8RoxgHlpOk7TM/CqWjXdrW8b26Fc6R3UsqLd+6HBLElifIanUc4rfPZ90gfGYctdjrLblGYCA2gYGORg6/wCa4levab71272dcL6jA2gRDXP2rd8vBWfEJkHpVYjTbLli/hs1KUqzEpSlApSlApSlBWdI+LrhcO95tSBCr/Ex0VfU/Ka5Rw/Dsxa5cOZ3Jdm7ydT/ANqu+m/EfpOLFlT+yw+/c1w+99kdnzL1HcBVoKPjuIyrA3NUmJvdRZLfXbQVMvN1t3wFUfEbvXOzfUTsr4nmfSg1fEO5YkmstgkAkCW5d5PL9ede8Tb1qs4liCrKqmMusjvP+PvoL/D4dVAHUuriS2Y7zBWAV0O5mtv4da6u3A3GvfJO4LfKtR4Jc1Rrxn6xzFtf4RIkiNPhW3XL1hlIW7ynIHUzqNg41PPerYtV6y5747TEGS5eYhFLFR2gI0179O+sa2LmVnCMUUkF8pyiNwWGlSeF27lsP1F8pn0bPbRp3iCT4nal7F4hcL9CW7YFoMCR2kcyS8MxkGTrXTHEWi2o1rp8/wCXNPCzO5t+elffuERIqLcUnZTWxNiLxey1zDq1u0ZyJcXtQNNSBy/GovFMQ92813qGtL9VYOnmwBBMya6a5+au7d/mwycPNJ/b1+ksWHUquwBGwmQZiTDCOQ+FVHErme6FlVAiQdACY1gSBA1nzq1xeLRUjMrADZdGWNY5ECe6qbCo+VrptdaDIntASdfeXXMO41w5rajTuxx5ReKXXdksi6jgwBlynQERqANPnFXgtoIVlcKo0Kh+Q2lKp+CWw1x7pUIq7azuNe0fX7Qq4xd5rVst1qwe0Bl7Rg7AzsSQDpXNPSNN56RpW4PBHFYsW0mBLHMZM6TMneYEeFbJxXC3bjZmS0QoyiFIUAb+6fvqs6J4ILauXriXGL+4VbKJE6tr361OYOokNcPgyD75Nd3D4vLiz3jm16Y+H8LPXKWtlrYOZkQ6x4Fo+Z5VF4ihLMbaOkkkKHBUDlpy0q6s3mTDm6MTbV3bJ1R0aOZMagc52qoxPFXJ7QDcgQdNO491a8szaZ+nllWYa1xi7cOW00yxBg/AfP7qtsatu2iIEckKAYVhqNNGXQzvOm9QsBOIxZfYINPQQPnLVPvu7XJNxYGpULEzPKdBPd3VwZJ5rvQpHaEzo7wkX8TZwyjsu4B393VrmvfkDetfRgEaCuU+xzhma7exJGiKLan+ZoZvUKF+3XV6hqUpSgUpSgUpSgVU9KeL/RcLcvbsBlQd7tog8pMnwBq2rmvtE4h12Kt4ZT2bI6x/62HZHmEk/wB9BTcGw2VZbVjLMTuSdST4k1i4/i8qwKswcq1qfE73WXY5CghYq4bdqF/eXDlXzOlQsXbCIEGwET3nWT6nWpWfPeZ/q2hlX+o7/AfeKruIXJJoKnEGJMTAmK121ZZ7gDAyxk8vE/jW0BZMVd4KyI76CmsXEX3kZhyCkCPiRWIvJYhSqz2Qd4gb785razgLZ3RfhH3ViucFtHYMvkfzmg1++9pRKXgzSBlGh13O8wN6k4S5fcEK5gawxkfOanXOj4+rcPqJ+Yiot7gFzkVPqQf160HjEcVvA5HIYryIGk67rFSMNx64kk29+ct8s0gVXtwi6s9gmdSZzE/MmseJu3whRiVUiNUgxzAOnKgncS4491CvaAJEiQRA10MTvFVTXmiMzAeDEfca8zUrheH6y6o5DtHyH5mB60NL7heENu0iqoJ3YT3+e8aD0qBx9gWFtbYtkn+WSNhOXTfN8BVuL6AluuKODlgESZMaIwM+nKofRJVfFm69u5et2weyN4AIBJ8tY50rG7M721uWxXsS1hEspctOqqGhYEeHanN3+tYLPFusIQJ2jtlAk/dWHGY3DXCxVQoLaAxAHITHdXrhViwz5jcyFRIKnWfAg6GvRrMUp1jr8v8AHnWrM+U3HY1MwtvZKFRETz05gH9GqPjb20tO4CzEAc5Og5CY39Kt7uDJluuY5tT2t501B5/hWpdKLX7S3ZVpJgnwnQfiaW5aYp9/2YuackR4euC4dUsEvbLFzI0BECRrrI5kaHevVlVgsEyE6Gd4G2/KpnEEZVW2txFA0Er3xHaUifCZqX0c4acTirFg6hmAaear2rm20oG9SK8yvt6dfbs/s/4X9HwNpSIdx1r98vrB8QuVfStir8Ar9qyxSlKBSlKBSlKDDjcUtq291zCIpdj3BRJ+VcX4Xda6737nv3WZz4ZjMeQEAeVbx7V+JZMKthTDX3C/2LDP/wAo/urScEcqigzcWxWVDWpm/kR7h35eZqfx3FTpVVegtat8h228ht84oPYHV2lU+9qW821+Wg9KqcQ368jU3HX5+H3VWvqY9aDNgrJbzNW+EsuWVndTkBEKpXXx1PInTxqPg8OdCGZSOamKs8DhgiwCTqSSdyTuTQSVFS+DYFsTeFi0VzbktsFBAJ/mPgPUgaiLFXXRbhmGS1dxF/GZLot3MPa6xgFtBuYA1aQRr4t50GHGdB8d10Iim3bzOcRnAW4oAi2toFmV999N+1tWuY2xcuqQpVQ0CT2mUb5ljQNt3+fKtsxeDv8ADsJdHX27tzE3VZbVhig6sI3aQgiJOSWEDQCTMHWOGWnW2BcPa10HISYE84ECaCSBApX6ar8T1xDi2LRnZiTmX5UEi7hkb3kU+YFYsNhUUsUUCdNPDf56elZ9VXvIAHmdvvr8t3UVsrkgROYho58wpEkj50JnSFxvE5LR727I9d/lNa/geLXbKsttsofRo5jxqzxdtsXiLdmyCdNARrJGYyPKKwY/oviLbFSFkGCJg8jz0599TXfhS017SiXuLs/v6+v+KtsN0msLhWsHDAuzhuunWBBywB6TOx2mqO/wy8u9tvQT/tmoVxSNCCPPStfi38qfCpPZs9ri1rs5HKd4LeXgPGovCrvW4l7z5iB3AEx7ogEiezJia18mto4Dh8tkHm3a/L5R8ajJmtkryyimCtJmYCtsv+6iNQcpAB5b899q6X7G+GTcvYk7KBaXzaHf5ZPtGufYhq7t0F4Z9HwNlCIYr1j9+Z+0QfIEL6Vk3hf0pSgUpSgUpSgUpXi9dCqWYwqgknuA1NBx/wBpHEOt4gUB7NhFSOWZu2xHoVH9tVPXwKqcRjTcu3LrTNx2cz/MSY9NqPiNKDDi7mZxUK3flrj+IUeQ/Qr9u3YzN3A/lVZh72hHPegz3Xk1kwVokzHkPkKjqs6d9WuHvdTleJykMPFh7g9Wigk4JibjACFQAGd8+5HhAj4+FWMxPhHzrFhbWVdTJ1LHvJ1J+NY8bbVTLl7ZOUaGfegL2TIB1HKgkWMSGzR9U5T5wDp8aw46wbgIW6UzDK0DUrMwJ5zHfsK9Lhxbt5EImZluZJkzHfWLEWrt10NxVChs7EMTmI9wQRoAYPoKCZatBQAo0AA9AIAnwFe6i3sYi5g5ZSIhiCFj+rYz8q8cLvs6s5PZLHJ/SNJnmCQSPAigk30JUgGDyMT8udYbvXXLqvdZOwuUBFKz5iTsJ08u6rC9hWWybxHYAk+Wo/A/A1HmoidoiYlic6jw1/Afj8q837ty3bZuwR72YkghQdRliCSNN68swjtKSGOsAmO6coMaRrVR0ivJAt22ZtSolnIjQnLn2BaOXI1E9Z0i3pK6JQGu4i5ee00EoygyWkkw0aaxUs8WuiW61Xzb6mSTuSD99WVlxh7FqzcsldAcx3b4bGfvrFcFltQBHc0T8YFd2GnTbgyZOa0zt64Ti7iq+IFnMiDISSDBOugO50quv8QssNVyn1ieekQOelXN3AqLSpbvsA3bZQ5CZhEGJjN6cqpOJ8Nae1cLZQTMh9BqdVPgaVrEzNiky1/iNtLl9LdsLruVA577dwFXeLxltCqqG+qIysCJgbEbDv8ACqroxaJd70DTbNMa77a7aad9WT3LmY5goWDsZ15ch41x2ndndX0s+jPDfpOMs2YlS4Lf0r2mnwIGX+4V9B1y72N8Mlr+KI2iyh8TD3P/AM/9VdRouUpSgUpSgUqk6VdJrOBthrks7SEtj3mP4KNJbl4mBXGelXTjFYglXuFUP/CtkhYOkNGriO/zFB2bjHSzB4aRdvrmE9he02nLKux84rQ+kvtTtXbdyxYtNFxXt9YzBYDDLIUTO/eK5hgeH4jFNksWnuHY5FLRI0zNsu25itosezPE21W/isltBctgoXzOc7Kv1eyup76CgZq8l62bj/RB7Qa5YYuoPuR2gPD+IfOtObFqDBMHx0++g88ReFjvP3f96rLOp86z8SxCsQFM6akbSaycOwxOsb7fryoLDh2HkzVqMCWZSW7CnNkjnGmvz+FWnA7VlFm6QBHPme6sVsyCdgS0TvlnSfSqxPXTW2LVItt5uJII12kldwNpqMMPnZc14uLZnKQJzRpmI+O1ZXZplHXl2WXQ+v8Ag1jw2Ha2jk9p3Ys2Xx0AE8gsD0qzJlu3nUt+zzqY1UiYGuxjn4/4wYIlEZ7nYLNME+4NFWeWwBPjNecZiczqtlXQlhMqwCqsFiSRrIEeZqeZMwRIjQ7mfyFBFxuJyx1bB8zKqzznf0iTUuoOEW21xyLah0MFwomSJInedqk372WGIJAnZcx8OzBn4UC9aLCC7ZN8kjKflPpNft3XTv09Ofy09RUXhhY52ZSoZ5VTuBAGo5SQTHjWd7kS0EgaaSfPQfrSiNae0LgllysIgAkrrB1kTOvhVPwax9Kxn7VhlQQTsCQCBHcC0ms/FsTbS0wS4xJh8odioaSFlSYBGpipnRPDJawtx7uGNw3h+zeQAp13B8IOk+lWxRuzHLbVZn30XOIwzElhdJjSSQdNhKmoljh5N1WKi4obMye7IkSNBAmqu5iGU9nrAAPrd+vpG1W2AxNzqDfW5bGuTKfeOvwG816Nt0pqJj1+aebPdD4u6veZlstZUnQW2DQIA1ECTz5Vr3HcYyoVDsc2naWDBEnmfKtouY0kBbiwRpsJ279JFarxQi/i0tLqq6H/AHN8oFZ5t0x/Z0YJra/Twm4C0luwqlyrGSwDQdYOoPKI+FY7QULmDlg3ak90DkAOQqVxC8TCmySJAg5SPEyOW52qVwGyj4qyHVjbDhnCIznInaIyICSDAU6c686rvr227F0CtCxhkwzr1d5RndT9bOSxYHmJMeERWz1rv/jGCxZVLeIUXgZtzKXAfBHAY+IjUVa8PxLmbd1YuLuR7rDkynx7uVWWTaUpQKUpQcN9qF924lcVvqLbFsHYrlDf7y362idDcHw+5iS2PYjbKjaWyeedhrGxA0HeeVdN6f8AQpceoe2QmIQQrH3WXfK0bCSYPKTvNcX4pg7+Gfq8TaZDrGYb8yVYdl950J1OtB9IYCzaS2q2FRbYHZFsALHgF0r1jMKl1Gt3FDIwgqef5Hx5V85cK47dsGbF+5a5lQSVPmp0PIa1svCenOLxuKs8Pu4g21ulle9YVRc91mC5tl1ESo586C147w3JiBg+G4i/cvN+8RmD2rCHm1wiUOu2p9YmBj/Z5i7eXNYtYhFB/dvDGeZW5GvgCYrq/A+B2MJb6vD2wgOrHdmPezHVj51Y0Hz7iuC4RGIuW7mHafduW2WfLSDUZMOk9kQOQ8K+iL1lXBV1DKdwQCD6Gtd4h0EwN2SLPVt/FaJSPHIOwT5qaDktvTav26CQYOvjW6472ZuNcPiQR/DdXX7af9Na5j+jWOs6vh2Zf4rUXB8F7Ueaig17F2rt0qGVQsjMQ31V2AEDeB86kXsQgJVmytplExPfvvXv6QJKnRhup0I8wdRXskEQYPgaCJw/FFw7HVQxCnvAAB/1TTiNpFJN1SpXQsrEHloSsSddqlG0MuUaDw0jyqLcwLNlVrrMivnykDU6ESQBzAO06CgzYewttYUHUk6mSSdSSTWfEKUEuCvPtCKx3FaQVaCPCR+B+dOM4zEYhQlwqRoC0mcuk6RuQI3qJ3tWd7HeBP68K8qGXLEEDcE5Z8QYOu9CNQO7X8B+Pwr9uOFBJ2AJPkNTUrNd4/iGu3VtEAdraZgHbMRzC/fW347FX7GSx2LiWxIFtRAzToQQS2g58o20rmmIxJZ2fUFiT/j4RX7bxzjZv1571pitWvdhkx2t2lun/iSkmQVM7RHppMVcOuEuZVQQQvaJEme7TWK0PhvSBrV1bpQMQ2bUzPnO/wAasL3SO3ednuKAzmc2ojYDaQRpXVGSs2jU/dzXxX12X+Mwlq2juT2VBJiY0E6Tr4VrfROwx6y/sdpyyBJBOh0jYVh4zxL9hkV82c6wZ0EH8vnVnat2rVhEdoaDIkqQTBPa0ka8jyrHjL7mKxK/D01WZ13IfMWLqVgiFBGum8kxH410n2N8N/f4k+FldPJ3M+MoP7TXMUVAmZJhu2ZJJOg79dgK+g+h3Cvo2Ds2SIYLmf8AreXf4MSPICud2rO/hLbxnRWggjMoMEagieYNZqUoFKUoFKUoFYcZhLd1Cl1FdDurAMD6Gs1KDQuNeyrB3ZayXw7cspzJOm6NrHgGFQOhXsq+h4wYq7fF3Jm6tVQrDMCpZiWOyloHjM6V0ylApSlApSlApSlBEx/DbN9ct60lwdzqD9+1azxD2cYR5Ns3LJ/kaV+y86eAitxpQcqx3s5xafubtq8PGbbeg7QPxFa7j+G4mx+/w9xB/FlzL9tJUfGu70oPntMQp2NZM1dp4n0Zwl+Tdw9ssd3Ayv8AbWG+daxxD2YWjrYv3LX8rAXF+cN/qNBztBv4n/A+VVPSnE5bOUfXOX0Gp+6PjW78Q6CY+1qqpeH/ALbgN6rcj5E1rWPtMnZxFpk5RdQqD5ZhB9KDW+G8ZtJb6t7Z2iYBEyCSOcnbbnUfo5gUxF4i4QgJJAkCMx0HkBV1e4Nh31C5SeamPlt8qrb/AEYP/DuA+DCPmPyqJRPZh6WcKt4e4EtuWBk6xsIg6d9Q7vBL4XPklZiR3xMecUxXCsQhzFC0RBXtbeG8elft7j982zaeOcaZSpbQnxMd9I7ERqGHguH6y8g3AOY+Q1++B61vD671r/RDCwr3O/sjyG/xMfCr680CpSn9D+GfScdZtxKq3WP/AE2+18C2Vf7q75XNfY3wzs38SRuRaTyEM5HgSVH9ldKoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFeLtsMCGAIO4IkH0Ne6UGt8R6C4G7r1Att/FaJT/AEr2T6itZ4h7LmEnD4nyW6v/ADpEfZNdKpQcQ4h0Sx9mS2HLgfWsnrB9kQ/+mtexARjkuoJ5q66j0YSK+kKjY3h9q8Mt60lwdzqGH+oUHz7ZVVAVQABsBoBWDF3O7XwG58AO+uwcR9m2CuSbYuWT3o5I+w8gDyiv3o/7PMNhrgusz3nUyueMqkcwoGp8Tt50F50V4X9Gwlmz9ZVGbxdu05+0TVrSlApSlApSlApSlB//2Q==' },
              { name: 'EPABX Systems', img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400' },
              { name: 'Access Control', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400' },
            ].map((cat, i) => (
              <div className="category-card" key={i}>
                <img src={cat.img} alt={cat.name} />
                <div className="category-overlay">
                  <h3>{cat.name}</h3>
                  <Link to="/products">Explore <i className="ri-arrow-right-line"></i></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Products */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Best Selling Products</h2>
          <ProductGrid limit={4} />
          <div className="center-btn">
            <Link to="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* 7. How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">Seamless Integration Process</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon"><i className="ri-chat-voice-line"></i></div>
              <h3>Consultation</h3>
              <p>We analyze your security needs and site layout professionally.</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><i className="ri-settings-5-line"></i></div>
              <h3>Custom Design</h3>
              <p>Our engineers design a bespoke system tailored to your budget.</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><i className="ri-tools-line"></i></div>
              <h3>Installation</h3>
              <p>Expert installation with complete setup and testing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. About Section */}
      <section className="about-home section">
        <div className="container flex align-center">
          <div className="half">
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600" alt="Office" style={{ borderRadius: '15px' }} />
          </div>
          <div className="half pl-3">
            <h2 className="section-title" style={{ textAlign: 'left' }}>Legacy of Trust</h2>
            <p>Founded in 1995, Plexus Telesolutions has been at the forefront of the security revolution in India. We don't just sell products; we provide peace of mind.</p>
            <ul className="list-check mt-1">
              <li><i className="ri-checkbox-circle-fill text-primary"></i> Govt. Certified Installers</li>
              <li><i className="ri-checkbox-circle-fill text-primary"></i> 100% Genuine Brands</li>
              <li><i className="ri-checkbox-circle-fill text-primary"></i> On-site Warranty Support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="testimonials-section section-bg">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonial-grid">
            {[
              { name: 'Amit Sharma', role: 'IT Manager', text: 'Plexus transformed our office security. Their IP cameras are top-notch!' },
              { name: 'Rajesh Gupta', role: 'Hotel Owner', text: 'The intercom system they installed is reliable and very easy to use.' },
              { name: 'Sneha Patel', role: 'Home Owner', text: 'Professional service and very neat installation. Highly recommended.' },
            ].map((t, i) => (
              <div className="testimonial-card" key={i}>
                <i className="ri-double-quotes-l text-primary" style={{ fontSize: '2rem' }}></i>
                <p>{t.text}</p>
                <div className="user-info">
                  <div>
                    <h4>{t.name}</h4>
                    <small>{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Why Choose Us */}
      <section className="why-choose-us section">
        <div className="container">
          <h2 className="section-title">Why Choose Plexus?</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <div className="card center p-2">
              <i className="ri-award-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Award Winning</h3>
            </div>
            <div className="card center p-2">
              <i className="ri-customer-service-2-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Expert Support</h3>
            </div>
            <div className="card center p-2">
              <i className="ri-price-tag-3-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Best Pricing</h3>
            </div>
            <div className="card center p-2">
              <i className="ri-shield-star-line text-primary" style={{ fontSize: '2.5rem' }}></i>
              <h3>Trusted Quality</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Map + Contact */}
      <section className="contact-map-section container">
        <div className="contact-info">
          <h2 className="section-title" style={{ textAlign: 'left' }}>Visit Our Office</h2>
          <p>Have questions? Drop by our headquarters or send us a message.</p>
          <div className="contact-details mt-2">
            <p><i className="ri-map-pin-line"></i> 123, Telecom Tower, Mumbai, India</p>
            <p><i className="ri-phone-line"></i> +91 98765 43210</p>
            <p><i className="ri-mail-line"></i> info@plexus.com</p>
          </div>
        </div>
        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120612.30870956428!2d72.8021021276063!3d19.145564415849504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714394000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Plexus Office Location"
          ></iframe>
        </div>
      </section>

      {/* 12. CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Secure Your Premises?</h2>
          <p>Get a customized security plan within 24 hours.</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-secondary">Request A Quote</Link>
            <a href="https://wa.me/919876543210" className="btn whatsapp-btn">
              <i className="ri-whatsapp-line"></i> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
