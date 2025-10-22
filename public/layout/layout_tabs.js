/*!
 * Copyright 2011 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.org
 */
  
/**
 * 支持多功能的功能布局，针对功能个性化配置代码。
 * 
 * @author TonyTan
 * @version 1.0, 2021-02-25
 */

Jxstar.currentPage = function(define, pageParam) {
	if (define == null) {
		JxHint.alert('layout_main define param define is null!');
		return;
	}

	var funid = define.nodeid;
	var pkcol = define.pkcol;
	var title = define.nodetitle;

	//创建功能布局
	var funTab = new Ext.TabPanel({
		border:false,
		closeAction:'close',
		activeTab:0,
		items:[]
	});
	
	var createTab = function(myfunid, funTab){
		var def = Jxstar.findNode(myfunid);
		var newtab = funTab.add({
			pagetype:'grid',
			title: def.nodetitle,
			autoScroll:true,
			layout:'fit',
			border:false,
			iconCls:'tab_grid'
		});
		//tab中只显示表格页面
		Jxstar.createPage(myfunid, 'gridpage', newtab);
	};
	
	//添加不同的功能
	createTab('store_in', funTab);
	createTab('store_mtype', funTab);
	createTab('store_house', funTab);
	createTab('store_mat', funTab);
	funTab.doLayout();
	
	funTab.on('beforetabchange', function(tabPanel, newTab, currentTab){
		
		return true;
	});

	funTab.on('tabchange', function(tabPanel, activeTab){
		
	});
	
	return funTab;
};
