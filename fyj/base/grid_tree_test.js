Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'状态', width:100, sortable:true}, field:{name:'fyj_check_info__fyj_auditing',type:'string'}},
	{col:{header:'序号', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_check_info__fyj_seq_no',type:'int'}},
	{col:{header:'项目名称', width:100, sortable:true}, field:{name:'fyj_check_info__fyj_project_name',type:'string'}},
	{col:{header:'允收标准', width:100, sortable:true}, field:{name:'fyj_check_info__fyj_pass_item',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_check_info__fyj_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_check_info__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_check_info__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_check_info__fyj_edit_dept',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'fyj_check_info__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_check_info__fyj_modify_date',type:'date'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_check_info__fyj_info_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_check_info__fyj_edit_userid',type:'string'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_check_info__fyj_modify_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_check_info__fyj_edit_deptid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'tree_test'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}