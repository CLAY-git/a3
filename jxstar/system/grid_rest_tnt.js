Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'截取时间', width:174, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'rest_tnt__tnt_date',type:'date'}},
	{col:{header:'功能ID', width:100, sortable:true, colindex:10000}, field:{name:'rest_tnt__fun_id',type:'string'}},
	{col:{header:'事件代号', width:100, sortable:true}, field:{name:'rest_tnt__event_code',type:'string'}},
	{col:{header:'请求数据', width:328, sortable:true}, field:{name:'rest_tnt__req_data',type:'string'}},
	{col:{header:'响应数据', width:335, sortable:true}, field:{name:'rest_tnt__out_data',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'rest_tnt__tnt_id',type:'string'}},
	{col:{header:'访问URL', width:100, sortable:true, hidden:true}, field:{name:'rest_tnt__req_url',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'rest_tnt'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}