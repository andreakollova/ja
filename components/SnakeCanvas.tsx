import React, { useEffect, useRef } from 'react';
import { Direction, Point } from '../types.ts';
import { GAME_CONFIG } from '../constants.tsx';

interface SnakeCanvasProps {
  onEat: () => void;
  onInteractionStart: () => void;
  onMenuHit: () => void;
  onThemeToggle: () => void;
  isPaused: boolean;
  resetKey: number;
  isDarkMode: boolean;
}

const SnakeCanvas: React.FC<SnakeCanvasProps> = ({ 
  onEat, 
  onInteractionStart, 
  onMenuHit, 
  onThemeToggle, 
  isPaused, 
  resetKey, 
  isDarkMode 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const onEatRef = useRef(onEat);
  const onInteractionStartRef = useRef(onInteractionStart);
  const onMenuHitRef = useRef(onMenuHit);
  const onThemeToggleRef = useRef(onThemeToggle);

  useEffect(() => { onEatRef.current = onEat; }, [onEat]);
  useEffect(() => { onInteractionStartRef.current = onInteractionStart; }, [onInteractionStart]);
  useEffect(() => { onMenuHitRef.current = onMenuHit; }, [onMenuHit]);
  useEffect(() => { onThemeToggleRef.current = onThemeToggle; }, [onThemeToggle]);

  const snakeRef = useRef<Point[]>([]); 
  const directionRef = useRef<Direction>(null);
  const directionQueueRef = useRef<Direction[]>([]);
  
  const foodRef = useRef<Point>({ x: 0, y: 0 });
  const frameIdRef = useRef<number>(0);
  const canvasSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const menuPositionRef = useRef<Point>({ x: 0, y: 0 });
  const themePositionRef = useRef<Point>({ x: 50, y: 50 });
  
  const isPausedRef = useRef(isPaused);
  const hasEatenRef = useRef(false);
  const isInsideMenuZoneRef = useRef(false);
  const isInsideThemeZoneRef = useRef(false);
  const lastInteractionTimeRef = useRef<number>(0);

  const foodColor = isDarkMode ? '#fafaf9' : '#78716c';
  const snakeColor = foodColor;
  const uiHintColor = isDarkMode ? '#78716c' : '#a8a29e';

  useEffect(() => {
    isPausedRef.current = isPaused;
    if (!isPaused && hasEatenRef.current) {
      spawnFood(canvasSizeRef.current.w, canvasSizeRef.current.h);
      hasEatenRef.current = false;
    }
  }, [isPaused]);

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.focus();
    }
  }, []);
  
  const queueDirection = (newDir: Direction) => {
    const lastPlanned = directionQueueRef.current.length > 0 
       ? directionQueueRef.current[directionQueueRef.current.length - 1] 
       : directionRef.current;
     
    if (!lastPlanned) {
      if (directionQueueRef.current.length === 0) {
        directionQueueRef.current.push(newDir);
      }
      return;
    }

    const isOpposite = 
      (lastPlanned === 'UP' && newDir === 'DOWN') ||
      (lastPlanned === 'DOWN' && newDir === 'UP') ||
      (lastPlanned === 'LEFT' && newDir === 'RIGHT') ||
      (lastPlanned === 'RIGHT' && newDir === 'LEFT');
    
    if (!isOpposite && lastPlanned !== newDir) {
       if (directionQueueRef.current.length < 2) {
          directionQueueRef.current.push(newDir);
       }
    }
  };

  const spawnFood = (width: number, height: number) => {
    const margin = 100;
    let x = 0, y = 0;
    let isValid = false;
    let attempts = 0;

    const exclusionWidth = Math.min(width * 0.8, 650);
    const exclusionHeight = Math.min(height * 0.5, 400);

    while (!isValid && attempts < 50) {
      x = margin + Math.random() * (width - margin * 2);
      y = margin + Math.random() * (height - margin * 2);

      const inExclusionX = x > (width / 2 - exclusionWidth / 2) && x < (width / 2 + exclusionWidth / 2);
      const inExclusionY = y > (height / 2 - exclusionHeight / 2 - 40) && y < (height / 2 + exclusionHeight / 2 - 40);

      const menu = menuPositionRef.current;
      const theme = themePositionRef.current;
      const distToMenu = Math.sqrt(Math.pow(x - menu.x, 2) + Math.pow(y - menu.y, 2));
      const distToTheme = Math.sqrt(Math.pow(x - theme.x, 2) + Math.pow(y - theme.y, 2));

      if ((!inExclusionX || !inExclusionY) && distToMenu > 120 && distToTheme > 120) {
        isValid = true;
      }
      attempts++;
    }

    foodRef.current = { x, y };
  };

  const initGame = (width: number, height: number) => {
    const startX = Math.floor(width / 2);
    const startY = Math.floor(height * 0.6);
    
    const initialSnake: Point[] = [];
    for (let i = 0; i < 20; i++) {
      initialSnake.push({ x: startX, y: startY + i * (GAME_CONFIG.segmentSize / 2) });
    }
    
    snakeRef.current = initialSnake;
    directionRef.current = null;
    directionQueueRef.current = [];
    menuPositionRef.current = { x: width - 50, y: 50 };
    themePositionRef.current = { x: 50, y: 50 };
    spawnFood(width, height);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvasSizeRef.current = { w, h };
      
      if (snakeRef.current.length === 0) {
        initGame(w, h);
      } else {
        menuPositionRef.current = { x: w - 50, y: 50 };
        themePositionRef.current = { x: 50, y: 50 };
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [resetKey]);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (isPausedRef.current) return;
      const key = e.key;

      if (key.startsWith('Arrow')) {
        e.preventDefault();
        onInteractionStartRef.current();
        
        if (key === 'ArrowUp') queueDirection('UP');
        else if (key === 'ArrowDown') queueDirection('DOWN');
        else if (key === 'ArrowLeft') queueDirection('LEFT');
        else if (key === 'ArrowRight') queueDirection('RIGHT');
      }
    };

    const handlePointerInput = (e: MouseEvent | TouchEvent) => {
      // Prevent processing emulated mouse events after touch
      const now = Date.now();
      if (e.type === 'mousedown' && now - lastInteractionTimeRef.current < 500) {
        return;
      }
      if (e.type === 'touchstart') {
        lastInteractionTimeRef.current = now;
      }

      if (isPausedRef.current) return;

      const target = e.target as HTMLElement;
      if (target.closest('button') || target.closest('nav') || target.closest('.modal-content') || target.closest('a')) {
        return;
      }

      // If it's a touch event, we should generally prevent default behavior to avoid scrolling/zooming glitches
      if (e.type === 'touchstart' && e.cancelable) {
        // We can't preventDefault if it's passive, but we handle logic below
      }

      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;
      
      const lastPlanned = directionQueueRef.current.length > 0 
          ? directionQueueRef.current[directionQueueRef.current.length - 1] 
          : directionRef.current;
      
      if (!lastPlanned) {
         onInteractionStartRef.current();
         const dx = clientX - cx;
         const dy = clientY - cy;
         if (Math.abs(dx) > Math.abs(dy)) {
             queueDirection(dx > 0 ? 'RIGHT' : 'LEFT');
         } else {
             queueDirection(dy > 0 ? 'DOWN' : 'UP');
         }
         return;
      }
      
      if (lastPlanned === 'UP' || lastPlanned === 'DOWN') {
         queueDirection(clientX < cx ? 'LEFT' : 'RIGHT');
      } else if (lastPlanned === 'LEFT' || lastPlanned === 'RIGHT') {
         queueDirection(clientY < cy ? 'UP' : 'DOWN');
      }
    };

    window.addEventListener('keydown', handleKeydown, { passive: false });
    window.addEventListener('touchstart', handlePointerInput, { passive: true });
    window.addEventListener('mousedown', handlePointerInput);

    const update = () => {
      if (isPausedRef.current) return;
      
      if (directionQueueRef.current.length > 0) {
        directionRef.current = directionQueueRef.current.shift()!;
      }
      if (!directionRef.current) return;
      
      const head = { ...snakeRef.current[0] };
      const speed = GAME_CONFIG.speed;
      switch (directionRef.current) {
        case 'UP': head.y -= speed; break;
        case 'DOWN': head.y += speed; break;
        case 'LEFT': head.x -= speed; break;
        case 'RIGHT': head.x += speed; break;
      }
      
      const { w, h } = canvasSizeRef.current;
      if (head.x < 0) head.x = w;
      if (head.x > w) head.x = 0;
      if (head.y < 0) head.y = h;
      if (head.y > h) head.y = 0;
      
      snakeRef.current.unshift(head);
      
      const dxFood = head.x - foodRef.current.x;
      const dyFood = head.y - foodRef.current.y;
      
      if (!hasEatenRef.current && Math.sqrt(dxFood * dxFood + dyFood * dyFood) < GAME_CONFIG.segmentSize + 10) {
        isPausedRef.current = true;
        hasEatenRef.current = true;
        onEatRef.current();
        return; 
      } else {
        snakeRef.current.pop();
      }
      
      const mx = menuPositionRef.current.x;
      const my = menuPositionRef.current.y;
      const isOverMenu = head.x > mx - 130 && head.x < mx + 40 && head.y > my - 40 && head.y < my + 40;
      
      if (isOverMenu) {
        if (!isInsideMenuZoneRef.current) {
          onMenuHitRef.current();
          isInsideMenuZoneRef.current = true;
        }
      } else {
        isInsideMenuZoneRef.current = false;
      }

      const tx = themePositionRef.current.x;
      const ty = themePositionRef.current.y;
      const isOverTheme = head.x > tx - 40 && head.x < tx + 130 && head.y > ty - 40 && head.y < ty + 40;
      if (isOverTheme) {
        if (!isInsideThemeZoneRef.current) {
          onThemeToggleRef.current();
          isInsideThemeZoneRef.current = true;
        }
      } else {
        isInsideThemeZoneRef.current = false;
      }
    };

    const draw = (context: CanvasRenderingContext2D) => {
      const { w, h } = canvasSizeRef.current;
      context.clearRect(0, 0, w, h);
      
      const mx = menuPositionRef.current.x;
      const my = menuPositionRef.current.y;
      const tx = themePositionRef.current.x;
      const ty = themePositionRef.current.y;

      context.strokeStyle = uiHintColor; 
      context.lineWidth = 2;
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(mx - 12, my - 7);
      context.lineTo(mx + 12, my - 7);
      context.moveTo(mx - 12, my);
      context.lineTo(mx + 12, my);
      context.moveTo(mx - 12, my + 7);
      context.lineTo(mx + 12, my + 7);
      context.stroke();

      if (directionRef.current && w >= 768) {
          context.font = '10px Inter, sans-serif';
          context.fillStyle = uiHintColor; 
          context.textAlign = 'right';
          context.fillText('HIT TO OPEN', mx - 25, my + 4);

          context.textAlign = 'left';
          context.fillText('HIT TO SWITCH', tx + 25, ty + 4);
      }

      context.beginPath();
      context.lineWidth = GAME_CONFIG.segmentSize;
      context.strokeStyle = snakeColor;
      context.lineJoin = 'round';
      context.lineCap = 'round';
      
      if (snakeRef.current.length > 1) {
        context.moveTo(snakeRef.current[0].x, snakeRef.current[0].y);
        for (let i = 1; i < snakeRef.current.length; i++) {
          const p1 = snakeRef.current[i - 1];
          const p2 = snakeRef.current[i];
          if (Math.abs(p1.x - p2.x) > 100 || Math.abs(p1.y - p2.y) > 100) {
            context.stroke();
            context.beginPath();
            context.moveTo(p2.x, p2.y);
          } else {
            context.lineTo(p2.x, p2.y);
          }
        }
        context.stroke();
      }

      if (!hasEatenRef.current || isPausedRef.current) {
        context.beginPath();
        context.strokeStyle = foodColor;
        context.lineWidth = 1.5;
        context.arc(foodRef.current.x, foodRef.current.y, 8, 0, Math.PI * 2);
        context.stroke();
        context.beginPath();
        context.fillStyle = foodColor;
        context.arc(foodRef.current.x, foodRef.current.y, 3, 0, Math.PI * 2);
        context.fill();
      }
    };

    const loop = () => {
      update();
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) draw(ctx);
      frameIdRef.current = requestAnimationFrame(loop);
    };

    frameIdRef.current = requestAnimationFrame(loop);
    
    return () => {
      window.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('touchstart', handlePointerInput);
      window.removeEventListener('mousedown', handlePointerInput);
      cancelAnimationFrame(frameIdRef.current);
    };
  }, [resetKey, isDarkMode]);

  return <canvas ref={canvasRef} tabIndex={0} className="block absolute top-0 left-0 w-full h-full z-0 cursor-crosshair focus:outline-none" />;
};

export default SnakeCanvas;