/*!
 * Copyright 2011 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.org
 */
  
/**
 * 统计功能模板，带树形对象。
 * 
 * @author TonyTan
 * @version 1.0, 2018-12-23
 */

Jxstar.currentPage = function(define, pageParam) {
	if (define == null) {
		JxHint.alert('layout_tree define param define is null!');
		return;
	}

	var funid = define.nodeid;
	
	var tbar = null, tt = define.treeteam;
	if (tt && tt.length > 1) tbar = new Ext.Toolbar();
	//创建树形布局面板
	var funLayout = new Ext.Panel({
		border:false,
		layout:'border',
		items:[{
			autoScroll:true,
			region:'west',
			layout:'fit',
			width:160,
			minSize: 0,
	        maxSize: 300,
			split:true,
			border:false,
			tbar:tbar
		},{
			region:'center',
			layout:'fit',
			border:false
		}]
	});
	
	//创建树形对象
	var tree = Jxstar.createTree(funid, funLayout);
	tree.hasCustClick = true;
	tree.on('click', function(node){
		var page = funLayout.getComponent(1).getComponent(0);
		var tbar = page.getTopToolbar();
		var param = '&tree_node_id='+node.id+encodeURIComponent('%');
		JxTotalGrid.exeStat(funid, tbar, {extParam:param});
	});
	
	//创建统计报表
	var hdCall = function(f) {
		var page = f(define, pageParam);
		if (!page) return;//单执行脚本
		funLayout.getComponent(1).add(page);
		funLayout.doLayout();
	};
	var url = '/public/layout/layout_total.js';
	Request.loadJS(url, hdCall);

	return funLayout;
};
