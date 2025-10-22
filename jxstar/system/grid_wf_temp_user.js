Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'分配人', width:100, sortable:true}, field:{name:'wf_temp_user__assign_user',type:'string'}},
	{col:{header:'账号', width:100, sortable:true}, field:{name:'wf_temp_user__user_code',type:'string'}},
	{col:{header:'部门名称', width:100, sortable:true}, field:{name:'wf_temp_user__dept_name',type:'string'}},
	{col:{header:'部门编码', width:100, sortable:true}, field:{name:'wf_temp_user__dept_code',type:'string'}},
	{col:{header:'分配人ID', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'wf_temp_user__assign_userid',type:'string'}},
	{col:{header:'备注', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:100
		})}, field:{name:'wf_temp_user__user_desc',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'wf_temp_user__tmp_userid',type:'string'}},
	{col:{header:'模拟节点ID', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'wf_temp_user__tmp_nodeid',type:'string'}},
	{col:{header:'部门ID', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'wf_temp_user__dept_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'wf_temp_user'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}