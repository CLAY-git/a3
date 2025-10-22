Jxstar.statParam = function(){
    
    //行样式设置
    var viewConfig = {
        getRowClass: function(record, index) {
            var c = record.get('house_name');
            if (c == '陈丽红') {
                return 'xbold';
            } else {
                return '';
            }
        }
    };
    
    //分组标题设置
    var groups = [
        {header:'名称', colspan:1, align:'center', areaIndex:'1'},
        {header:'统计', colspan:3, align:'center', areaIndex:'2'}
    ];
    
  	var v = encodeURIComponent('%');
    return {viewConfig:viewConfig, groups:groups, extParam:'&tree_node_id='+v, report_xls_stat:'1'};
 };