Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'方案编码', width:100, sortable:true}, field:{name:'fyj_quality_case_cfg__fyj_case_code',type:'string'}},
	{col:{header:'方案名称', width:100, sortable:true}, field:{name:'fyj_quality_case_cfg__fyj_case_name',type:'string'}},
	{col:{header:'检验类型', width:100, sortable:true}, field:{name:'fyj_quality_case_cfg__fyj_check_type',type:'string'}},
	{col:{header:'抽检方式', width:100, sortable:true}, field:{name:'fyj_quality_case_cfg__fyj_spot_check_type',type:'string'}},
	{col:{header:'抽检数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_case_cfg__fyj_spot_check_num',type:'float'}},
	{col:{header:'抽检比率%', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_case_cfg__fyj_spot_check_rate',type:'float'}},
	{col:{header:'序号', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_quality_case_cfg__fyj_seq_no',type:'int'}},
	{col:{header:'项目名称', width:100, sortable:true}, field:{name:'fyj_quality_case_cfg__fyj_project_name',type:'string'}},
	{col:{header:'允收标准', width:100, sortable:true}, field:{name:'fyj_quality_case_cfg__fyj_pass_item',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_quality_case_cfg__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_quality_case_cfg__fyj_imp_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_quality_case_cfg'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}