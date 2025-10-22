Jxstar.statParam = function(){
    
    //扩展统计后事件
    var afterPage = function(layout, config){
        //增加自定义的按钮
        var tbar = layout.getTopToolbar();
        var btns = tbar.find('name', 'start_date'); 
        var d = Date.parseDate('2018-06-10', 'Y-m-d');
        btns[0].setValue(d);
        
        var sel_dept = tbar.find('name', 'sel_dept');
        sel_dept[0].setWidth(200);
        sel_dept[0].wrap.setWidth(200);
        tbar.doLayout();
    };
    
    //扩展统计参数
    var extParam = function(grid){
        var tbar = grid.ownerCt.getTopToolbar();
        var sel_deptids = tbar.find('name', 'sel_deptid');
        var sel_deptid = '';
        if (sel_deptids.length > 0){
            sel_deptid = sel_deptids[0].getValue();
        }
        
        var extwheresql = '';
        if (sel_deptid.length > 0) {
            var ids = sel_deptid.split(';');
            for (var i = 0; i < ids.length; i++) {
                if (ids[i].length > 0) {
                	extwheresql += "dept_id like '"+ids[i]+"%' or ";
                }
            }
            extwheresql = extwheresql.substr(0, extwheresql.length-4);
        }
        if (extwheresql.length > 0) {
            extwheresql = ' and ('+ extwheresql +')';
            var e = encodeURIComponent;
        	return '&extwheresql='+e(extwheresql);
        } else {
            return '';
        }
    };
    
    return {afterPage:afterPage, report_xls_stat:'1', extParam:extParam};
};