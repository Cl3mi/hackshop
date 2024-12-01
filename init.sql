--
-- PostgreSQL database dump
--

-- Dumped from database version 16.4 (Debian 16.4-1.pgdg120+1)
-- Dumped by pg_dump version 16.4 (Debian 16.4-1.pgdg120+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    product_id integer NOT NULL,
    name character varying(100) NOT NULL,
    description text,
    price numeric(10,2) NOT NULL,
    reviews text,
    image_path character varying(255),
    image character varying(255)
);


ALTER TABLE public.products OWNER TO postgres;

--
-- Name: products_product_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.products_product_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.products_product_id_seq OWNER TO postgres;

--
-- Name: products_product_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.products_product_id_seq OWNED BY public.products.product_id;


--
-- Name: reviews; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.reviews (
    review_id integer NOT NULL,
    product_id integer,
    username character varying(50),
    review text,
    rating integer,
    CONSTRAINT reviews_rating_check CHECK (((rating >= 1) AND (rating <= 5)))
);


ALTER TABLE public.reviews OWNER TO postgres;

--
-- Name: reviews_review_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.reviews_review_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reviews_review_id_seq OWNER TO postgres;

--
-- Name: reviews_review_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reviews_review_id_seq OWNED BY public.reviews.review_id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    user_id integer NOT NULL,
    username character varying(50) NOT NULL,
    password character varying(100) NOT NULL,
    groups character varying(50)
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_user_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_user_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_user_id_seq OWNER TO postgres;

--
-- Name: users_user_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_user_id_seq OWNED BY public.users.user_id;


--
-- Name: vouchers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.vouchers (
    voucher_code character varying(20) NOT NULL,
    voucher_type character varying(20),
    amount numeric(10,2),
    valid_from date,
    valid_until date,
    CONSTRAINT vouchers_voucher_type_check CHECK (((voucher_type)::text = ANY ((ARRAY['fixed'::character varying, 'percentage'::character varying])::text[])))
);


ALTER TABLE public.vouchers OWNER TO postgres;

--
-- Name: products product_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products ALTER COLUMN product_id SET DEFAULT nextval('public.products_product_id_seq'::regclass);


--
-- Name: reviews review_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews ALTER COLUMN review_id SET DEFAULT nextval('public.reviews_review_id_seq'::regclass);


--
-- Name: users user_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN user_id SET DEFAULT nextval('public.users_user_id_seq'::regclass);


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.products (product_id, name, description, price, reviews, image_path, image) FROM stdin;
1	Supermoto Racing Rims	High-strength racing rims for ultimate performance on the track.	299.99		\N	wheelie4.jpg
2	Durable Plastics Kit	Complete set of high-quality plastics for your supermoto bike.	149.99		\N	exc2.jpg
3	Custom Graphics Package	Personalized graphics for a unique look and enhanced visibility.	89.99		\N	view3.jpg
4	All-Terrain Tires	Versatile tires designed for excellent grip on various terrains.	129.99		\N	exc.jpg
5	Premium Leather Riding Suit	Top-grade leather suit for maximum protection and comfort.	399.99		\N	decor.jpeg
6	LED Headlight Kit	Bright and durable LED headlights for improved night visibility.	89.99		\N	view.jpg
7	Heavy-Duty Chain	High-performance chain designed for durability and strength.	59.99		\N	wash.jpg
8	High-Performance Brake Pads	Enhanced brake pads for superior stopping power.	49.99		\N	view5.jpg
9	Adjustable Racing Suspension	Advanced suspension system for better handling and comfort.	499.99		\N	double.jpg
10	Carbon Fiber Frame Guard	Lightweight carbon fiber guard to protect your bike’s frame.	119.99		\N	view2.jpg
11	Sport Exhaust System	Performance exhaust system for increased power and a throaty sound.	349.99		\N	view4.jpg
12	Handlebar Grips Set	Comfortable and durable grips for a secure hold during rides.	29.99		\N	view6.jpg
14	Race-Ready Fuel Tank	Larger fuel tank designed for extended rides and racing.	199.99		\N	exc3.jpg
15	High-Output Spark Plugs	Spark plugs optimized for performance and reliability.	24.99		\N	view7.jpg
16	Cooling System Upgrade	Enhanced cooling system to keep your engine running at optimal temperatures.	279.99		\N	jump.JPG
17	Adventure Saddle Bag	Spacious and rugged saddle bag for all your gear.	159.99		\N	stoppie.jpeg
18	Protective Hand Guards	Durable hand guards to protect your hands in rough conditions.	69.99		\N	doubleview.jpg
19	Custom Seat Cover	Stylish and comfortable seat cover for improved riding experience.	49.99		\N	wheelie3.jpg
20	Supermoto Tuning Kit	Complete tuning kit for maximizing your bike’s performance.	749.99		\N	wheelie.jpeg
13	Aluminum Kickstand	Sturdy aluminum kickstand for reliable support.	9.99		\N	wheelie2.jpeg
\.


--
-- Data for Name: reviews; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reviews (review_id, product_id, username, review, rating) FROM stdin;
70	1	john_doe	These rims are incredibly durable and improve performance significantly.	5
71	1	jane_smith	Good quality but a bit pricey.	4
72	1	mary_johnson	Not impressed with the finish quality.	3
73	2	michael_brown	Perfect fit for my bike, easy installation.	5
74	2	patricia_williams	High-quality plastics, but a bit expensive.	4
75	2	robert_jones	Average product, not as durable as I hoped.	3
76	3	linda_garcia	The custom graphics really make my bike stand out.	5
77	3	james_miller	Great design but took longer to arrive than expected.	4
78	3	elizabeth_davis	The colors faded quicker than I anticipated.	3
79	4	william_rodriguez	Fantastic grip in all conditions, very pleased.	5
80	4	barbara_martinez	Good tires, but they wear out faster than expected.	4
81	4	richard_hernandez	Okay for the price, but not the best performance.	3
82	5	jennifer_wilson	Absolutely worth the price for the protection and comfort.	5
83	5	charles_lopez	Excellent suit, but the size was a bit off.	4
84	5	nancy_anderson	Very comfortable but seems to be a bit heavy.	3
85	6	thomas_taylor	The LED headlights are very bright and last long.	5
86	6	susan_thomas	Easy to install, but the brightness could be improved.	4
87	6	daniel_moore	Decent lights but they flicker occasionally.	3
88	7	sarah_jackson	Heavy-duty chain that has lasted me a long time.	5
89	7	matthew_white	Good chain but a bit heavy.	4
90	7	karen_harris	It’s durable but rusty after a few months.	3
92	8	nancy_lewis	The brake pads are good but a bit noisy.	4
93	8	mark_scott	Not as effective as I hoped for off-road use.	3
94	9	emily_roberts	The suspension has significantly improved my bike handling.	5
95	9	george_lee	Expensive but worth every penny for the performance.	4
96	9	martha_perez	Good suspension, but the setup was complicated.	3
97	10	paul_sanders	The carbon fiber guard looks great and is very light.	5
98	10	lisa_king	Nice guard, but the fit was not perfect.	4
99	10	steven_carter	It’s lightweight but not as protective as I expected.	3
100	11	john_doe	The exhaust system gives a great sound and performance boost.	5
101	11	jane_smith	Performance is good but it’s quite loud.	4
102	11	mary_johnson	The exhaust didn’t meet my expectations for power.	3
103	12	michael_brown	Comfortable grips that provide a solid hold.	5
104	12	patricia_williams	The grips are good but feel a bit too soft.	4
105	12	robert_jones	They wear out quickly under heavy use.	3
106	13	linda_garcia	The kickstand is sturdy and reliable.	5
107	13	james_miller	Good kickstand, but it feels a bit flimsy.	4
108	13	elizabeth_davis	It’s functional but not very stylish.	3
109	14	william_rodriguez	Perfect for long rides, very durable.	5
110	14	barbara_martinez	The fuel tank is great but it took too long to fit.	4
111	14	richard_hernandez	Larger tank but it affects the bike’s balance.	3
112	15	jennifer_wilson	Spark plugs are high-quality and reliable.	5
113	15	charles_lopez	Performance is good but they are quite expensive.	4
114	15	nancy_anderson	Not as reliable as other brands.	3
115	16	thomas_taylor	The cooling system upgrade keeps the engine cool even under stress.	5
116	16	susan_thomas	Effective cooling, but installation was tricky.	4
117	16	daniel_moore	The system works but the cost is quite high.	3
118	17	sarah_jackson	Very spacious and rugged, holds all my gear.	5
119	17	matthew_white	The saddle bag is well-made but could use more pockets.	4
120	17	karen_harris	It’s durable but the straps are not very adjustable.	3
122	18	nancy_lewis	Good protection but they are a bit bulky.	4
123	18	mark_scott	They do their job but are not very stylish.	3
124	19	emily_roberts	The seat cover is very comfortable and fits well.	5
125	19	george_lee	Nice cover, but it gets hot in direct sunlight.	4
126	19	martha_perez	It’s comfortable but not very durable.	3
127	20	paul_sanders	The tuning kit has dramatically improved my bike’s performance.	5
128	20	lisa_king	Good performance boost but quite expensive.	4
129	20	steven_carter	Effective kit but the installation instructions were unclear.	3
91	8	alvo_malvo	Great stopping power, very responsive.	5
121	18	alvo_malvo	Perfect for when you and your friend are flying around corners, screaming ‘AAAHHHHH!’—and need a last line of defense!	5
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (user_id, username, password, groups) FROM stdin;
1	test	test	admin
2	admin	admin	admin_group
3	john_doe	password1	user_group
4	jane_smith	password2	user_group
5	mary_johnson	password3	user_group
6	michael_brown	password4	user_group
7	patricia_williams	password5	user_group
8	robert_jones	password6	user_group
9	linda_garcia	password7	user_group
10	james_miller	password8	user_group
11	elizabeth_davis	password9	user_group
12	william_rodriguez	password10	user_group
13	barbara_martinez	password11	user_group
14	richard_hernandez	password12	user_group
15	jennifer_wilson	password13	user_group
16	charles_lopez	password14	user_group
17	nancy_anderson	password15	user_group
18	thomas_taylor	password16	user_group
19	susan_thomas	password17	user_group
20	daniel_moore	password18	user_group
21	sarah_jackson	password19	user_group
22	matthew_white	password20	user_group
23	karen_harris	password21	user_group
24	anthony_clark	password22	user_group
25	nancy_lewis	password23	user_group
26	mark_scott	password24	user_group
27	emily_roberts	password25	user_group
28	george_lee	password26	user_group
29	martha_perez	password27	user_group
30	paul_sanders	password28	user_group
31	lisa_king	password29	user_group
32	steven_carter	password30	user_group
49	alvo_malvo	temporary_password	user_group
\.


--
-- Data for Name: vouchers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.vouchers (voucher_code, voucher_type, amount, valid_from, valid_until) FROM stdin;
ALWAYS10	fixed	10.00	2024-11-01	2025-12-31
15OFF	percentage	15.00	2024-11-10	2025-11-30
TAKE5	fixed	5.00	2024-11-15	2024-12-15
LATEST	percentage	20.00	2024-09-20	2024-10-31
WINTER20	percentage	20.00	2024-11-20	2024-12-31
\.


--
-- Name: products_product_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.products_product_id_seq', 1, false);


--
-- Name: reviews_review_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reviews_review_id_seq', 129, true);


--
-- Name: users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_user_id_seq', 49, true);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (product_id);


--
-- Name: reviews reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_pkey PRIMARY KEY (review_id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (user_id);


--
-- Name: users users_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_key UNIQUE (username);


--
-- Name: vouchers vouchers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vouchers
    ADD CONSTRAINT vouchers_pkey PRIMARY KEY (voucher_code);


--
-- Name: reviews reviews_product_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(product_id);


--
-- Name: reviews reviews_username_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_username_fkey FOREIGN KEY (username) REFERENCES public.users(username);


--
-- Add Cart
--

-- Table for storing user carts
CREATE TABLE public.carts (
    cart_id VARCHAR(255) PRIMARY KEY,
    username VARCHAR(255) REFERENCES public.users(username),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for storing cart items
CREATE TABLE public.cart_items (
    cart_item_id SERIAL PRIMARY KEY,
    cart_id VARCHAR(255) REFERENCES public.carts(cart_id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES public.products(product_id),
    quantity INTEGER NOT NULL,
    CONSTRAINT quantity_check CHECK (quantity > 0),
    CONSTRAINT unique_cart_item UNIQUE (cart_id, product_id)
);




--
-- PostgreSQL database dump complete
--

